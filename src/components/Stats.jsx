import React from "react";
import { statsData } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Stats() {
  const { isDark } = useTheme();
  return (
    <section className={`py-11 border-b transition-colors ${isDark ? "bg-[#0b112c] border-indigo-500/20" : "bg-slate-50 border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {statsData.map((item) => (
          <div key={item.label}>
            <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">
              {item.value}
            </div>
            <div className={`text-sm font-medium mt-1 ${isDark ? "text-slate-300" : "text-slate-600"}`}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}