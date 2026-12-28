import React from "react";
import { galleryImages } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Gallery() {
  const { isDark } = useTheme();
  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-cyan-400" : "text-indigo-600"}`}>Campus Life</span>
        <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Classroom, Lab & Placement Drives</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {galleryImages.map((img) => (
          <div key={img.title} className={`group relative rounded-2xl overflow-hidden border ${isDark ? "border-indigo-500/25" : "border-slate-200 shadow-sm"}`}>
            <img src={img.url} alt={img.title} className="w-full h-52 object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-4">
              <span className="text-sm font-semibold text-white">{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}