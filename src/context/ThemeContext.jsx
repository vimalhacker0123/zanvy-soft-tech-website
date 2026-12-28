import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export const ACCENT_THEMES = [
  {
    id: "indigo",
    name: "Ocean Indigo",
    swatch: "#4f46e5",
    primary: "#4f46e5",
    secondary: "#06b6d4",
    accent: "#22d3ee",
    glow: "rgba(79, 70, 229, 0.35)",
    surfaceDark: "#070b1e",
    cardDark: "#0e1430",
    surfaceLight: "#ffffff",
    cardLight: "#f8fafc",
    borderDark: "rgba(99, 102, 241, 0.28)",
    borderLight: "rgba(79, 70, 229, 0.18)",
  },
  {
    id: "emerald",
    name: "Emerald Mint",
    swatch: "#10b981",
    primary: "#059669",
    secondary: "#14b8a6",
    accent: "#34d399",
    glow: "rgba(16, 185, 129, 0.35)",
    surfaceDark: "#051412",
    cardDark: "#0b2420",
    surfaceLight: "#f7fcfa",
    cardLight: "#ecfdf5",
    borderDark: "rgba(16, 185, 129, 0.3)",
    borderLight: "rgba(5, 150, 105, 0.22)",
  },
  {
    id: "amber",
    name: "Amber Gold",
    swatch: "#f59e0b",
    primary: "#d97706",
    secondary: "#f97316",
    accent: "#fbbf24",
    glow: "rgba(245, 158, 11, 0.35)",
    surfaceDark: "#140f06",
    cardDark: "#241b0b",
    surfaceLight: "#fffdf8",
    cardLight: "#fffbeb",
    borderDark: "rgba(245, 158, 11, 0.3)",
    borderLight: "rgba(217, 119, 6, 0.22)",
  },
  {
    id: "rose",
    name: "Rose Coral",
    swatch: "#f43f5e",
    primary: "#e11d48",
    secondary: "#ec4899",
    accent: "#fb7185",
    glow: "rgba(244, 63, 94, 0.35)",
    surfaceDark: "#160711",
    cardDark: "#260d1d",
    surfaceLight: "#fff9fb",
    cardLight: "#fff1f2",
    borderDark: "rgba(244, 63, 94, 0.3)",
    borderLight: "rgba(225, 29, 72, 0.22)",
  },
  {
    id: "violet",
    name: "Violet Pulse",
    swatch: "#8b5cf6",
    primary: "#7c3aed",
    secondary: "#a855f7",
    accent: "#c084fc",
    glow: "rgba(139, 92, 246, 0.35)",
    surfaceDark: "#0d081d",
    cardDark: "#191033",
    surfaceLight: "#faf8ff",
    cardLight: "#f5f3ff",
    borderDark: "rgba(139, 92, 246, 0.3)",
    borderLight: "rgba(124, 58, 237, 0.22)",
  },
];

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved = window.localStorage.getItem("zst-theme-mode");
    return saved ? saved === "dark" : true;
  });

  const [accentId, setAccentId] = useState(() => {
    if (typeof window === "undefined") return "indigo";
    return window.localStorage.getItem("zst-accent-theme") || "indigo";
  });

  const accentTheme = useMemo(
    () => ACCENT_THEMES.find((t) => t.id === accentId) || ACCENT_THEMES[0],
    [accentId]
  );

  useEffect(() => {
    window.localStorage.setItem("zst-theme-mode", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem("zst-accent-theme", accentTheme.id);
    const root = document.documentElement;
    root.style.setProperty("--zst-primary", accentTheme.primary);
    root.style.setProperty("--zst-secondary", accentTheme.secondary);
    root.style.setProperty("--zst-accent", accentTheme.accent);
    root.style.setProperty("--zst-glow", accentTheme.glow);
    root.style.setProperty("--zst-surface-dark", accentTheme.surfaceDark);
    root.style.setProperty("--zst-card-dark", accentTheme.cardDark);
    root.style.setProperty("--zst-surface-light", accentTheme.surfaceLight);
    root.style.setProperty("--zst-card-light", accentTheme.cardLight);
    root.style.setProperty(
      "--zst-border",
      isDark ? accentTheme.borderDark : accentTheme.borderLight
    );
    root.setAttribute("data-accent", accentTheme.id);
  }, [accentTheme, isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        setIsDark,
        toggleTheme,
        accentId: accentTheme.id,
        setAccentId,
        accentTheme,
        accentThemes: ACCENT_THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}