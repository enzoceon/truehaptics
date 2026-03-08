import { useState, useEffect, useCallback, useRef, type MouseEvent } from "react";

const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";
type NavigatorWithDeviceMemory = Navigator & { deviceMemory?: number };
type ThemeToggleOrigin = MouseEvent<HTMLElement> | HTMLElement;

const getRevealOrigin = (origin?: ThemeToggleOrigin) => {
  if (origin && "currentTarget" in origin) {
    const rect = origin.currentTarget.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  if (origin instanceof HTMLElement) {
    const rect = origin.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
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
  root.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
}

export function useTheme() {
  const isTransitioningRef = useRef(false);
  const lastToggleAtRef = useRef(0);

  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggle = useCallback((origin?: ThemeToggleOrigin) => {
    const now = performance.now();
    if (now - lastToggleAtRef.current < 280) return;
    lastToggleAtRef.current = now;
    if (isTransitioningRef.current) return;

    const currentTheme = getStoredTheme();
    const nextTheme: Theme = currentTheme === "dark" ? "light" : "dark";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory ?? 0;
    const hardwareThreads = navigator.hardwareConcurrency ?? 0;

    // Keep expensive circular reveal only for clearly high-end devices.
    const shouldUseCircularReveal =
      Boolean(document.startViewTransition) &&
      !prefersReducedMotion &&
      !isCoarsePointer &&
      deviceMemory >= 8 &&
      hardwareThreads >= 8;

    if (!shouldUseCircularReveal || !document.startViewTransition) {
      setThemeState(nextTheme);
      return;
    }

    const { x, y } = getRevealOrigin(origin);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    isTransitioningRef.current = true;
    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      applyThemeToDOM(nextTheme);
    });

    setThemeState(nextTheme);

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
            easing: "cubic-bezier(0.3, 0.7, 0.2, 1)",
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

