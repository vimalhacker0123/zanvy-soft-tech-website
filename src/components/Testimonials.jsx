import React from "react";
import { Star } from "lucide-react";
import { testimonialsData } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Testimonials() {
  const { isDark } = useTheme();
  return (
    <section className={`py-20 border-y transition-colors ${isDark ? "bg-[#0b112c] border-indigo-500/20" : "bg-slate-50 border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>What Our Students Say</h2>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${isDark ? "bg-[#0e1430] border-amber-500/30" : "bg-white border-amber-300 shadow-sm"}`}>
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <span className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>4.9 / 5.0</span>
            <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>Google Rating (500+ Reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonialsData.map((t) => (
            <div key={t.name} className={`p-6 rounded-2xl border ${isDark ? "bg-[#0e1430] border-indigo-500/25" : "bg-white border-slate-200 shadow-sm"}`}>
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>&ldquo;{t.feedback}&rdquo;</p>
              <div className={`mt-4 pt-3 border-t ${isDark ? "border-indigo-500/20" : "border-slate-200"}`}>
                <div className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{t.name}</div>
                <div className={`text-xs font-medium ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}