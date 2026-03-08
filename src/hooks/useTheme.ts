import { useState, useEffect, useCallback, useRef } from "react";

const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

export function useTheme() {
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
    const x = event?.clientX ?? window.innerWidth - 40;
    const y = event?.clientY ?? 24;

    // Calculate the maximum radius needed to cover the entire screen
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Use View Transition API if available
    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        setThemeState((prev) => (prev === "light" ? "dark" : "light"));
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1500,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else {
      // Fallback for browsers without View Transition API
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
    }
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}
