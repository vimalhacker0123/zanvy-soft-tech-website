import React from "react";
import { Building2, TrendingUp } from "lucide-react";
import { placedStudents } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Placements() {
  const { isDark } = useTheme();
  return (
    <section id="placements" className="py-20 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-cyan-400" : "text-indigo-600"}`}>Placement Records</span>
        <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Our Placed Students</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {placedStudents.map((s) => (
          <div key={s.name} className={`rounded-2xl overflow-hidden border transition ${isDark ? "bg-[#0e1430] border-indigo-500/25" : "bg-white border-slate-200 shadow-sm"}`}>
            <img src={s.photo} alt={s.name} className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>{s.name}</h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>{s.role}</p>
              <div className={`mt-4 pt-3 border-t flex items-center justify-between text-sm ${isDark ? "border-indigo-500/20" : "border-slate-200"}`}>
                <span className={`flex items-center gap-1.5 font-semibold ${isDark ? "text-cyan-400" : "text-indigo-700"}`}>
                  <Building2 className="w-4 h-4" />
                  {s.company}
                </span>
                <span className={`flex items-center gap-1 font-bold ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>
                  <TrendingUp className="w-4 h-4" />
                  {s.package}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}