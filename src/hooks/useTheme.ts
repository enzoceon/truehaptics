import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };

export function useTheme() {
  const isTransitioningRef = useRef(false);
  const revealAnimationRef = useRef<Animation | null>(null);
  const transitionTokenRef = useRef(0);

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

  const toggle = useCallback((event?: React.MouseEvent) => {
    if (isTransitioningRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;
    const canUseViewTransition = typeof document.startViewTransition === "function";
    const shouldUseCircularReveal = !prefersReducedMotion && !(isCoarsePointer && isLowMemoryDevice);

    if (!canUseViewTransition) {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      return;
    }

    isTransitioningRef.current = true;

    if (!shouldUseCircularReveal) {
      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setThemeState((prev) => (prev === "light" ? "dark" : "light"));
        });
      });

      transition.finished.finally(() => {
        isTransitioningRef.current = false;
      });
      return;
    }

    const target = event?.currentTarget as HTMLElement | null;
    const rect = target?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : event?.clientX ?? window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : event?.clientY ?? 24;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1150,
            easing: "cubic-bezier(0.3, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // noop
      })
      .finally(() => {
        transition.finished.finally(() => {
          isTransitioningRef.current = false;
          root.classList.remove("theme-transitioning");
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

