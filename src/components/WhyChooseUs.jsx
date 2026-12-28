import React from "react";
import { Award, Laptop, Briefcase, Mic, FileText } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const features = [
  { title: "Expert Trainers", desc: "Learn from working IT professionals with 8–10+ years of experience.", icon: Award },
  { title: "Live Projects", desc: "Build real-time industry applications to showcase on GitHub.", icon: Laptop },
  { title: "Internship", desc: "Hands-on internship experience with completion certificate.", icon: Briefcase },
  { title: "Mock Interviews", desc: "Technical & HR mock rounds conducted every weekend.", icon: Mic },
  { title: "Resume Building", desc: "ATS-friendly resume preparation & LinkedIn profile optimization.", icon: FileText },
];

export default function WhyChooseUs() {
  const { isDark } = useTheme();
  return (
    <section id="why-us" className={`py-20 border-y transition-colors ${isDark ? "bg-[#0b112c] border-indigo-500/20" : "bg-slate-50 border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>Why Choose Us</span>
          <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Built for Your IT Career Success</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className={`p-5 rounded-2xl border transition ${isDark ? "bg-[#0e1430] border-indigo-500/25" : "bg-white border-slate-200 shadow-sm"}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-700"}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{f.title}</h3>
                <p className={`text-sm mt-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}