import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";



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

    // Mobile devices get the instant toggle to avoid View Transition jank/overlap artifacts.
    const shouldUseFancyReveal = !prefersReducedMotion && !isCoarsePointer;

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
    const viewportOffsetX = window.visualViewport?.offsetLeft ?? 0;
    const viewportOffsetY = window.visualViewport?.offsetTop ?? 0;
    const x = rect ? rect.left + rect.width / 2 + viewportOffsetX : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 + viewportOffsetY : 24 + viewportOffsetY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const pixelsPerMs = 0.9;
    const animationDuration = Math.min(1200, Math.max(700, Math.round(endRadius / pixelsPerMs)));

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
            duration: animationDuration,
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

