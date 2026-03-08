import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { trigger } from "@/lib/haptics";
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

    if (!document.startViewTransition || prefersReducedMotion) {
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
    const y = rect ? rect.top + rect.height / 2 + 10 : 24;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const animationDuration = 1000;

    isTransitioningRef.current = true;
    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    // Haptic at start
    trigger("light");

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
          // Haptic at end
          trigger("light");
        });
      });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

