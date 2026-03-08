import { useState, useEffect, useCallback, useRef, type MouseEvent } from "react";
import { flushSync } from "react-dom";
const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };
type ThemeToggleOrigin = MouseEvent<HTMLElement> | HTMLElement;

const getRevealOrigin = (origin?: ThemeToggleOrigin) => {
  if (origin && "currentTarget" in origin) {
    const rect = origin.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if (origin instanceof HTMLElement) {
    const rect = origin.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  return { x: window.innerWidth - 40, y: 24 };
};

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

  const toggle = useCallback((origin?: ThemeToggleOrigin) => {
    if (isTransitioningRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isVeryLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 2;
    const shouldUseFancyReveal = !prefersReducedMotion && !isVeryLowMemoryDevice;

    if (!document.startViewTransition || !shouldUseFancyReveal) {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      return;
    }

    const { x, y } = getRevealOrigin(origin);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const duration = isCoarsePointer ? 1000 : 1200;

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
            duration,
            easing: "cubic-bezier(0.32, 0.72, 0, 1)",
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


