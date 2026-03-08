import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";

const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

// Only ultra-fast repeated taps skip animation entirely.
const RAPID_CLICK_THRESHOLD = 140;

export function useTheme() {
  const revealAnimationRef = useRef<Animation | null>(null);
  const lastToggleTime = useRef(0);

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

  const toggle = useCallback(() => {
    const now = performance.now();
    const timeSinceLast = now - lastToggleTime.current;
    lastToggleTime.current = now;

    const root = document.documentElement;

    // Cancel any in-flight visual effect instantly so next tap always works.
    revealAnimationRef.current?.cancel();
    revealAnimationRef.current = null;
    root.classList.remove("theme-transitioning");

    // Commit theme change immediately in the same input frame.
    flushSync(() => {
      setThemeState((prev) => (prev === "light" ? "dark" : "light"));
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldSkipAnimation = prefersReducedMotion || timeSinceLast < RAPID_CLICK_THRESHOLD;

    if (shouldSkipAnimation) return;

    // Lightweight non-blocking polish animation after instant theme flip.
    root.classList.add("theme-transitioning");
    revealAnimationRef.current = root.animate(
      {
        opacity: [0.94, 1],
        filter: ["saturate(0.98)", "saturate(1)"],
      },
      {
        duration: 260,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );

    revealAnimationRef.current.finished.finally(() => {
      root.classList.remove("theme-transitioning");
      revealAnimationRef.current = null;
    });
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}
