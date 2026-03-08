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

  const toggle = useCallback((event?: React.MouseEvent<HTMLElement>) => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;
    const canUseViewTransition = typeof document.startViewTransition === "function";
    const shouldUseCircularReveal = !prefersReducedMotion && !(isCoarsePointer && isLowMemoryDevice);

    revealAnimationRef.current?.cancel();
    revealAnimationRef.current = null;

    const root = document.documentElement;
    root.classList.remove("theme-transitioning");

    if (!canUseViewTransition) {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      return;
    }

    const token = ++transitionTokenRef.current;
    isTransitioningRef.current = true;
    root.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });
    });

    transition.ready
      .then(() => {
        if (token !== transitionTokenRef.current) return;

        if (!shouldUseCircularReveal) {
          revealAnimationRef.current = document.documentElement.animate(
            { opacity: [0, 1] },
            {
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

  const toggle = useCallback((event?: React.MouseEvent<HTMLElement>) => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as NavigatorWithDeviceMemory).deviceMemory;
    const isLowMemoryDevice = typeof deviceMemory === "number" && deviceMemory <= 4;
    const canUseViewTransition = typeof document.startViewTransition === "function";
    const shouldUseCircularReveal = !prefersReducedMotion && !(isCoarsePointer && isLowMemoryDevice);

    revealAnimationRef.current?.cancel();
    revealAnimationRef.current = null;

    const root = document.documentElement;
    root.classList.remove("theme-transitioning");

    if (!canUseViewTransition) {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      return;
    }

    const token = ++transitionTokenRef.current;
    isTransitioningRef.current = true;
    root.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });
    });

    transition.ready
      .then(() => {
        if (token !== transitionTokenRef.current) return;

        if (!shouldUseCircularReveal) {
          revealAnimationRef.current = document.documentElement.animate(
            { opacity: [0, 1] },
            {
              duration: 1500,
              easing: "linear",
              pseudoElement: "::view-transition-new(root)",
            }
          );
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

        revealAnimationRef.current = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1500,
            easing: "linear",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // noop
      })
      .finally(() => {
        transition.finished.finally(() => {
          if (token !== transitionTokenRef.current) return;
          isTransitioningRef.current = false;
          root.classList.remove("theme-transitioning");
          revealAnimationRef.current = null;
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

          }
        );
      })
      .catch(() => {
        // noop
      })
      .finally(() => {
        transition.finished.finally(() => {
          if (token !== transitionTokenRef.current) return;
          isTransitioningRef.current = false;
          root.classList.remove("theme-transitioning");
          revealAnimationRef.current = null;
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

