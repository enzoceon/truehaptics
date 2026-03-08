import { useState, useEffect, useCallback, useRef } from "react";

const THEME_KEY = "truehaptics_theme";

type Theme = "light" | "dark";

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
  const lastToggleAtRef = useRef(0);
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    const now = performance.now();
    if (now - lastToggleAtRef.current < 220) return;
    lastToggleAtRef.current = now;

    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle, setTheme: setThemeState };
}

