import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };

export function useTheme() {
  const isTransitioningRef = useRef(false);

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

  const toggle = useCallback((source?: React.MouseEvent<HTMLElement> | HTMLElement | null) => {
    if (isTransitioningRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;
    const shouldUseFancyReveal = !prefersReducedMotion && !(isCoarsePointer && isLowMemoryDevice);

    if (!document.startViewTransition || !shouldUseFancyReveal) {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      return;
    }

    const targetElement = source && typeof source === "object" && "currentTarget" in source
      ? source.currentTarget
      : source instanceof HTMLElement
        ? source
        : null;

    const rect = targetElement?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 24;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    isTransitioningRef.current = true;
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
            duration: 900,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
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

