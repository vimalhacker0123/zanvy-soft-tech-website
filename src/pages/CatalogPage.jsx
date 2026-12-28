import React from "react";
import { ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import EnquiryForm from "../components/EnquiryForm";

function CatalogPage({
  sectionTitle,
  basePath,
  items = [],
  activeSlug = null,
  onNavigate,
  onEnquire,
}) {
  const { isDark } = useTheme();

  const selectedItem = activeSlug
    ? items.find((item) => item.slug === activeSlug) || items[0]
    : null;

  const go = (to) => {
    if (typeof onNavigate === "function") {
      onNavigate(to);
    } else {
      window.history.pushState({}, "", to);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 space-y-14">
      {selectedItem ? (
        <section className="space-y-8">
          <button
            type="button"
            onClick={() => go(basePath)}
            className={`inline-flex items-center gap-2 text-sm font-semibold cursor-pointer ${
              isDark
                ? "text-cyan-300 hover:text-cyan-200"
                : "text-indigo-700 hover:text-indigo-900"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {sectionTitle}
          </button>

          <div
            className={`p-8 md:p-10 rounded-3xl border space-y-10 ${
              isDark
                ? "bg-[#0e1430] border-indigo-500/30"
                : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-cyan-400">
                {sectionTitle}
              </p>
              <h1
                className={`mt-2 text-3xl md:text-4xl font-extrabold ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {selectedItem.title}
              </h1>
              <p
                className={`mt-4 text-base max-w-3xl ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {selectedItem.shortDesc}
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {selectedItem.highlights.map((point) => (
                  <div
                    key={point}
                    className={`flex items-center gap-3 p-4 rounded-2xl border ${
                      isDark
                        ? "bg-[#070b1e] border-indigo-500/20 text-slate-200"
                        : "bg-slate-50 border-slate-200 text-slate-800"
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-sm font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {Array.isArray(selectedItem.sections) && selectedItem.sections.length > 0 && (
              <div className="space-y-8 pt-6 border-t border-indigo-500/20">
                {selectedItem.sections.map((sec) => (
                  <article
                    key={sec.heading}
                    className={`p-6 md:p-8 rounded-2xl border space-y-4 ${
                      isDark
                        ? "bg-[#070b1e]/80 border-indigo-500/20"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <h2
                      className={`text-2xl font-bold ${
                        isDark ? "text-cyan-300" : "text-indigo-700"
                      }`}
                    >
                      {sec.heading}
                    </h2>

                    {sec.paragraphs?.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-sm md:text-base leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-700"
                        }`}
                      >
                        {para}
                      </p>
                    ))}

                    {sec.listTitle && (
                      <h3
                        className={`pt-2 text-base font-bold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {sec.listTitle}
                      </h3>
                    )}

                    {Array.isArray(sec.bullets) && (
                      <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                        {sec.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className={`flex items-start gap-2.5 text-sm ${
                              isDark ? "text-slate-200" : "text-slate-800"
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onEnquire?.(selectedItem.title)}
                className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 cursor-pointer"
              >
                Enquire for {selectedItem.title}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-cyan-400">
              ZanvySoftTech
            </p>
            <h1
              className={`mt-2 text-3xl md:text-4xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {sectionTitle}
            </h1>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => go(`${basePath}/${item.slug}`)}
                className={`group text-left p-6 rounded-2xl border transition hover:-translate-y-1 flex flex-col justify-between cursor-pointer ${
                  isDark
                    ? "bg-[#0e1430] border-indigo-500/25 hover:border-cyan-400/50"
                    : "bg-white border-slate-200 hover:border-indigo-400 shadow-sm"
                }`}
              >
                <div>
                  <h2
                    className={`text-xl font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {item.title}
                  </h2>
                  <p
                    className={`mt-2 text-sm ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.shortDesc}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 group-hover:gap-2.5 transition-all">
                  Open Page <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <EnquiryForm variant="section" />
    </div>
  );
}

export default CatalogPage;