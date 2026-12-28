import React from "react";
import { trainersData } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Trainers() {
  const { isDark } = useTheme();
  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>Meet Our Mentors</span>
        <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Industry-Experienced Trainers</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {trainersData.map((t) => (
          <div key={t.name} className={`p-6 rounded-2xl border flex items-center gap-4 ${isDark ? "bg-[#0e1430] border-indigo-500/25" : "bg-white border-slate-200 shadow-sm"}`}>
            <img src={t.photo} alt={t.name} className="w-20 h-20 rounded-xl object-cover shrink-0 border border-indigo-500/30" />
            <div>
              <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>{t.name}</h3>
              <p className={`text-xs font-semibold ${isDark ? "text-cyan-400" : "text-indigo-700"}`}>{t.exp} • {t.company}</p>
              <p className={`text-sm mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>{t.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}