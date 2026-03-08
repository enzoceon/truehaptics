import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { trigger } from "@/lib/haptics";
const THEME_KEY = "truehaptics_theme";

export type Theme = "light" | "dark" | "glass";

const THEME_CYCLE: Theme[] = ["light", "dark", "glass"];

export function useTheme() {
  const isTransitioningRef = useRef(false);

  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light" || stored === "glass") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "glass-theme");
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "glass") {
      root.classList.add("dark", "glass-theme");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggle = useCallback((source?: React.MouseEvent<HTMLElement> | HTMLElement | null) => {
    if (isTransitioningRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      setThemeState((prev) => {
        const idx = THEME_CYCLE.indexOf(prev);
        return THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
      });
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
        setThemeState((prev) => {
          const idx = THEME_CYCLE.indexOf(prev);
          return THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
        });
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
