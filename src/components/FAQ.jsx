import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function FAQ() {
  const { isDark } = useTheme();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-16 max-w-3xl mx-auto px-6">
      <div className="text-center mb-10">
        <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-cyan-400" : "text-indigo-600"}`}>FAQ</span>
        <h2 className={`text-3xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Frequently Asked Questions</h2>
      </div>

      <div className="space-y-3">
        {faqData.map((item, idx) => (
          <div key={item.q} className={`rounded-xl border overflow-hidden ${isDark ? "bg-[#0e1430] border-indigo-500/25" : "bg-white border-slate-200 shadow-sm"}`}>
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className={`w-full px-5 py-4 text-left flex items-center justify-between font-semibold cursor-pointer ${isDark ? "text-white" : "text-slate-900"}`}
            >
              <span>{item.q}</span>
              <ChevronDown className={`w-5 h-5 transition ${isDark ? "text-cyan-400" : "text-indigo-600"} ${openIdx === idx ? "rotate-180" : ""}`} />
            </button>
            {openIdx === idx && (
              <div className={`px-5 pb-4 text-sm leading-relaxed border-t pt-3 ${isDark ? "text-slate-400 border-indigo-500/15" : "text-slate-600 border-slate-100"}`}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}