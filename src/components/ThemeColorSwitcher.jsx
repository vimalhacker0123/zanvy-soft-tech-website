import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeColorSwitcher() {
  const { accentThemes, accentId, setAccentId, isDark } = useTheme();

  return (
    <div
      role="group"
      aria-label="Website color themes"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border transition-colors ${
        isDark
          ? "bg-[#0c122c]/90 border-white/15"
          : "bg-slate-100/95 border-slate-300/80"
      }`}
    >
      {accentThemes.map((theme) => {
        const active = theme.id === accentId;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => setAccentId(theme.id)}
            title={theme.name}
            aria-label={`Switch to ${theme.name} theme`}
            aria-pressed={active}
            style={{ backgroundColor: theme.swatch }}
            className={`w-4 h-4 rounded-full transition-all duration-200 cursor-pointer ${
              active
                ? "scale-125 ring-2 ring-offset-2 " +
                  (isDark
                    ? "ring-white ring-offset-[#0c122c]"
                    : "ring-slate-900 ring-offset-slate-100")
                : "opacity-80 hover:opacity-100 hover:scale-110"
            }`}
          />
        );
      })}
    </div>
  );
}