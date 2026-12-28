import React from "react";
import { Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { coursesData } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

export default function Courses({ onSelectCourse }) {
  const { isDark } = useTheme();
  return (
    <section id="courses" className="py-20 max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-cyan-400" : "text-indigo-600"}`}>Popular Courses</span>
        <h2 className={`text-3xl sm:text-4xl font-bold mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>Job-Oriented Training Programs</h2>
        <p className={`mt-3 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Choose your career track with practical labs, live projects, and full placement assistance.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coursesData.map((course) => (
          <div
            key={course.id}
            className={`p-6 rounded-2xl border transition flex flex-col justify-between ${
              isDark ? "bg-[#0e1430] border-indigo-500/25 hover:border-cyan-400/50" : "bg-white border-slate-200 hover:border-indigo-400 shadow-sm"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                  isDark ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30" : "bg-indigo-50 text-indigo-700 border-indigo-200"
                }`}>
                  {course.level}
                </span>
                <span className={`flex items-center gap-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  {course.duration}
                </span>
              </div>

              <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{course.title}</h3>
              <p className={`text-2xl font-extrabold mt-2 ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>{course.fees}</p>

              <ul className="mt-5 space-y-2">
                {course.skills.map((skill) => (
                  <li key={skill} className={`flex items-center gap-2 text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectCourse(course.title)}
              className={`mt-6 w-full py-2.5 rounded-xl border text-sm font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                isDark
                  ? "bg-indigo-600/20 text-cyan-300 border-indigo-500/40 hover:bg-indigo-600 hover:text-white"
                  : "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-600 hover:text-white"
              }`}
            >
              View Details / Enquire
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}