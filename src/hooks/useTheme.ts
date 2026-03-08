import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";

const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";
type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };

// Very fast repeated taps skip animation entirely for true instant response.
const RAPID_CLICK_THRESHOLD = 160;

export function useTheme() {
  const revealAnimationRef = useRef<Animation | null>(null);
  const activeTransitionRef = useRef<any>(null);
  const lastToggleTime = useRef(0);

  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggle = useCallback((event?: React.MouseEvent<HTMLElement> | React.PointerEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => {
    const now = performance.now();
    const timeSinceLast = now - lastToggleTime.current;
    lastToggleTime.current = now;

    const root = document.documentElement;

    // Ensure tap is never blocked by in-flight transitions.
    revealAnimationRef.current?.cancel();
    revealAnimationRef.current = null;
    if (activeTransitionRef.current) {
      activeTransitionRef.current.skipTransition();
      activeTransitionRef.current = null;
    }
    root.classList.remove("theme-transitioning");

    const canUseViewTransition = typeof document.startViewTransition === "function";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldSkipAnimation = timeSinceLast < RAPID_CLICK_THRESHOLD || !canUseViewTransition || prefersReducedMotion;

    if (shouldSkipAnimation) {
      flushSync(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });
      return;
    }

    const target = event?.currentTarget as HTMLElement | null;
    const rect = target?.getBoundingClientRect();
    const pointerX = event && "clientX" in event ? event.clientX : undefined;
    const pointerY = event && "clientY" in event ? event.clientY : undefined;
    const x = rect ? rect.left + rect.width / 2 : pointerX ?? window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : pointerY ?? 24;

    root.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });
    });
    activeTransitionRef.current = transition;

    transition.ready
      .then(() => {
        if (activeTransitionRef.current !== transition) return;

        const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
        const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
        const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;
        const shouldUseCircularReveal = !(isCoarsePointer && isLowMemoryDevice);

        if (!shouldUseCircularReveal) {
          revealAnimationRef.current = document.documentElement.animate(
            { opacity: [0, 1] },
            {
              duration: 320,
              easing: "linear",
              pseudoElement: "::view-transition-new(root)",
            }
          );
          return;
        }

        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        revealAnimationRef.current = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 420,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {})
      .finally(() => {
        transition.finished.finally(() => {
          if (activeTransitionRef.current !== transition) return;
          activeTransitionRef.current = null;
          root.classList.remove("theme-transitioning");
          revealAnimationRef.current = null;
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}
