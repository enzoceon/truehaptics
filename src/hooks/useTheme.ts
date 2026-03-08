import { useState, useEffect, useCallback, useRef, type MouseEvent } from "react";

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

function getStoredTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeToDOM(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem(THEME_KEY, theme);
}

export function useTheme() {
  const isTransitioningRef = useRef(false);
  const lastToggleAtRef = useRef(0);
  const revealAnimationRef = useRef<Animation | null>(null);

  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  // Sync DOM on mount and when theme changes via React state
  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggle = useCallback((origin?: ThemeToggleOrigin) => {
    const now = performance.now();
    if (now - lastToggleAtRef.current < 250) return;
    lastToggleAtRef.current = now;
    if (isTransitioningRef.current) return;

    const nextTheme: Theme = (localStorage.getItem(THEME_KEY) === "dark" ? "light" : "dark");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isVeryLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 2;
    const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;

    const canUseViewTransition = Boolean(document.startViewTransition) && !prefersReducedMotion && !isVeryLowMemoryDevice;

    if (!canUseViewTransition) {
      applyThemeToDOM(nextTheme);
      setThemeState(nextTheme);
      return;
    }

    const shouldUseCircularReveal = !isCoarsePointer && !isLowMemoryDevice;
    const { x, y } = getRevealOrigin(origin);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    isTransitioningRef.current = true;
    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    // Use direct DOM manipulation inside the callback to avoid React queue issues
    const transition = document.startViewTransition(() => {
      applyThemeToDOM(nextTheme);
    });

    // Sync React state outside the view transition callback
    setThemeState(nextTheme);

    transition.ready
      .then(() => {
        if (!shouldUseCircularReveal) return;

        revealAnimationRef.current?.cancel();
        revealAnimationRef.current = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 980,
            easing: "cubic-bezier(0.22, 0.8, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {})
      .finally(() => {
        transition.finished.finally(() => {
          isTransitioningRef.current = false;
          root.classList.remove("theme-transitioning");
          revealAnimationRef.current = null;
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

