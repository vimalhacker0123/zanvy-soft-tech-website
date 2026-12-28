import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Code2,
  Briefcase,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  Box,
  Sparkles,
  Cpu,
  Cloud,
  Bug,
  Terminal,
  Globe,
  Shield,
  Laptop,
  FolderKanban,
  Award,
  BarChart3,
  ScanFace,
  CandlestickChart,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import {
  SERVICES_ITEMS,
  STUDENTS_ITEMS,
  PRODUCTS_ITEMS,
} from "../data/siteCatalog";

const HERO_BG_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop";

const campusNodes = [
  {
    title: "The Code Lab",
    desc: "Daily hands-on coding",
    icon: Code2,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Career Hub",
    desc: "Direct interview drives",
    icon: Briefcase,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Student Hub",
    desc: "Live team projects",
    icon: Users,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Mentorship",
    desc: "1-on-1 expert guidance",
    icon: GraduationCap,
    color: "from-amber-500 to-orange-600",
  },
];

const COURSE_OPTIONS = [
  {
    label: "Java Full Stack",
    path: "/#courses",
    icon: Terminal,
    pillDark:
      "bg-indigo-500/30 border-indigo-300/80 text-indigo-100 shadow-[0_0_28px_rgba(99,102,241,0.65)]",
    pillLight:
      "bg-indigo-100/95 border-indigo-500 text-indigo-950 shadow-[0_8px_22px_rgba(79,70,229,0.24)]",
  },
  {
    label: "Python Full Stack",
    path: "/#courses",
    icon: Code2,
    pillDark:
      "bg-sky-500/30 border-sky-300/80 text-sky-100 shadow-[0_0_28px_rgba(14,165,233,0.65)]",
    pillLight:
      "bg-sky-100/95 border-sky-500 text-sky-950 shadow-[0_8px_22px_rgba(2,132,199,0.24)]",
  },
  {
    label: "MERN Stack",
    path: "/#courses",
    icon: BookOpen,
    pillDark:
      "bg-fuchsia-500/30 border-fuchsia-300/80 text-fuchsia-100 shadow-[0_0_28px_rgba(217,70,239,0.65)]",
    pillLight:
      "bg-fuchsia-100/95 border-fuchsia-500 text-fuchsia-950 shadow-[0_8px_22px_rgba(192,38,211,0.24)]",
  },
  {
    label: "Data Science & AI",
    path: "/#courses",
    icon: Cpu,
    pillDark:
      "bg-violet-500/30 border-violet-300/80 text-violet-100 shadow-[0_0_28px_rgba(139,92,246,0.65)]",
    pillLight:
      "bg-violet-100/95 border-violet-500 text-violet-950 shadow-[0_8px_22px_rgba(124,58,237,0.24)]",
  },
  {
    label: "AWS & DevOps",
    path: "/#courses",
    icon: Cloud,
    pillDark:
      "bg-orange-500/30 border-orange-300/80 text-orange-100 shadow-[0_0_28px_rgba(249,115,22,0.65)]",
    pillLight:
      "bg-orange-100/95 border-orange-500 text-orange-950 shadow-[0_8px_22px_rgba(234,88,12,0.24)]",
  },
  {
    label: "Software Testing (QA)",
    path: "/#courses",
    icon: Bug,
    pillDark:
      "bg-rose-500/30 border-rose-300/80 text-rose-100 shadow-[0_0_28px_rgba(244,63,94,0.65)]",
    pillLight:
      "bg-rose-100/95 border-rose-500 text-rose-950 shadow-[0_8px_22px_rgba(225,29,72,0.24)]",
  },
];

const SERVICE_PALETTES = [
  {
    icon: Globe,
    pillDark:
      "bg-cyan-500/30 border-cyan-300/80 text-cyan-100 shadow-[0_0_28px_rgba(6,182,212,0.65)]",
    pillLight:
      "bg-cyan-100/95 border-cyan-500 text-cyan-950 shadow-[0_8px_22px_rgba(8,145,178,0.24)]",
  },
  {
    icon: Layers,
    pillDark:
      "bg-teal-500/30 border-teal-300/80 text-teal-100 shadow-[0_0_28px_rgba(20,184,166,0.65)]",
    pillLight:
      "bg-teal-100/95 border-teal-500 text-teal-950 shadow-[0_8px_22px_rgba(13,148,136,0.24)]",
  },
  {
    icon: Shield,
    pillDark:
      "bg-blue-500/30 border-blue-300/80 text-blue-100 shadow-[0_0_28px_rgba(59,130,246,0.65)]",
    pillLight:
      "bg-blue-100/95 border-blue-500 text-blue-950 shadow-[0_8px_22px_rgba(37,99,235,0.24)]",
  },
];

const STUDENT_PALETTES = [
  {
    icon: Laptop,
    pillDark:
      "bg-emerald-500/30 border-emerald-300/80 text-emerald-100 shadow-[0_0_28px_rgba(16,185,129,0.65)]",
    pillLight:
      "bg-emerald-100/95 border-emerald-500 text-emerald-950 shadow-[0_8px_22px_rgba(5,150,105,0.24)]",
  },
  {
    icon: FolderKanban,
    pillDark:
      "bg-lime-500/30 border-lime-300/80 text-lime-100 shadow-[0_0_28px_rgba(132,204,22,0.65)]",
    pillLight:
      "bg-lime-100/95 border-lime-500 text-lime-950 shadow-[0_8px_22px_rgba(101,163,13,0.24)]",
  },
  {
    icon: Award,
    pillDark:
      "bg-teal-500/30 border-teal-300/80 text-teal-100 shadow-[0_0_28px_rgba(45,212,191,0.65)]",
    pillLight:
      "bg-teal-100/95 border-teal-500 text-teal-950 shadow-[0_8px_22px_rgba(15,118,110,0.24)]",
  },
];

const PRODUCT_PALETTES = [
  {
    icon: BarChart3,
    pillDark:
      "bg-amber-500/30 border-amber-300/80 text-amber-100 shadow-[0_0_28px_rgba(245,158,11,0.65)]",
    pillLight:
      "bg-amber-100/95 border-amber-500 text-amber-950 shadow-[0_8px_22px_rgba(217,119,6,0.24)]",
  },
  {
    icon: ScanFace,
    pillDark:
      "bg-yellow-500/30 border-yellow-300/80 text-yellow-100 shadow-[0_0_28px_rgba(234,179,8,0.65)]",
    pillLight:
      "bg-yellow-100/95 border-yellow-500 text-yellow-950 shadow-[0_8px_22px_rgba(202,138,4,0.24)]",
  },
  {
    icon: CandlestickChart,
    pillDark:
      "bg-pink-500/30 border-pink-300/80 text-pink-100 shadow-[0_0_28px_rgba(236,72,153,0.65)]",
    pillLight:
      "bg-pink-100/95 border-pink-500 text-pink-950 shadow-[0_8px_22px_rgba(219,39,119,0.24)]",
  },
];

function buildCatalogTicker(items, basePath, groupLabel, palettes, fallbackTitles) {
  const source =
    Array.isArray(items) && items.length > 0
      ? items.map((item) => ({
          label: item.title,
          path: `${basePath}/${item.slug}`,
        }))
      : fallbackTitles.map((title) => ({
          label: title,
          path: basePath,
        }));

  return source.map((entry, index) => {
    const palette = palettes[index % palettes.length];
    return {
      label: entry.label,
      group: groupLabel,
      path: entry.path,
      icon: palette.icon || Box,
      pillDark: palette.pillDark,
      pillLight: palette.pillLight,
    };
  });
}

export default function Hero({ onEnquire, onExploreServices, onNavigate }) {
  const { isDark, accentTheme } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const tickerItems = useMemo(() => {
    const courses = COURSE_OPTIONS.map((item) => ({
      ...item,
      group: "Courses",
    }));

    const services = buildCatalogTicker(
      SERVICES_ITEMS,
      "/services",
      "Services",
      SERVICE_PALETTES,
      ["Web Design & Development", "SEO & Growth", "Cloud & QA"]
    );

    const students = buildCatalogTicker(
      STUDENTS_ITEMS,
      "/students",
      "Students",
      STUDENT_PALETTES,
      ["Industrial Training", "Internship Programs", "Final Year Projects"]
    );

    const products = buildCatalogTicker(
      PRODUCTS_ITEMS,
      "/products",
      "Products",
      PRODUCT_PALETTES,
      ["Order Management Suite", "Face Attendance", "Trading Terminal UI"]
    );

    return [...courses, ...services, ...students, ...products];
  }, []);

  useEffect(() => {
    if (paused || tickerItems.length === 0) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % tickerItems.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [paused, tickerItems.length]);

  const currentItem = tickerItems[activeIdx] || tickerItems[0];
  const TickerIcon = currentItem.icon || Sparkles;

  const handleGo = (path) => {
    if (path.startsWith("/#") || path.startsWith("#")) {
      const id = path.replace(/^\/?#/, "");
      if (typeof onNavigate === "function") {
        onNavigate(path);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (typeof onNavigate === "function") {
      onNavigate(path);
    } else if (path === "/services" && typeof onExploreServices === "function") {
      onExploreServices();
    } else {
      window.history.pushState({}, "", path);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  return (
    <section
      id="home"
      style={{
        backgroundColor: isDark ? accentTheme.surfaceDark : accentTheme.surfaceLight,
        borderColor: "var(--zst-border)",
      }}
      className="relative overflow-hidden border-b transition-colors duration-300"
    >
      <style>{`
        @keyframes zstHeroReveal {
          0% {
            opacity: 0;
            transform: translateY(26px) scale(0.97);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        @keyframes zstShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes zstTickerPop {
          0% {
            opacity: 0.35;
            transform: translateY(10px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .zst-hero-reveal {
          animation: zstHeroReveal 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .zst-shimmer-text {
          background-size: 200% 200%;
          animation: zstShimmer 4.2s ease-in-out infinite;
        }
        .zst-ticker-pop {
          animation: zstTickerPop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center justify-center py-20 px-6">
        {/* Background Image: clear in BOTH Dark & Light mode */}
        <img
          src={HERO_BG_IMAGE}
          alt="ZanvySoftTech collaborative workspace"
          style={{
            opacity: isDark ? 0.85 : 0.95,
            filter: isDark ? "none" : "brightness(0.96) contrast(1.05)",
          }}
          className="absolute inset-0 w-full h-full object-cover object-center z-0 scale-105 zst-animate-float transition-all duration-300"
        />

        {/* Balanced Overlay: Dark navy veil vs Light translucent veil */}
        <div
          aria-hidden="true"
          style={{
            background: isDark
              ? `linear-gradient(180deg, ${accentTheme.surfaceDark}a6 0%, ${accentTheme.surfaceDark}8c 50%, ${accentTheme.surfaceDark}d9 100%)`
              : `linear-gradient(180deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.48) 50%, rgba(255,255,255,0.72) 100%)`,
          }}
          className="absolute inset-0 z-[1] transition-all duration-300"
        />

        {/* Page-Open Diagonal Spotlight Sweep */}
        <div
          aria-hidden="true"
          style={{
            animation:
              "zstSpotlightSweep 1.35s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
          }}
          className="pointer-events-none absolute inset-y-0 w-1/2 z-[2]"
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center zst-hero-reveal">
          <div
            style={{ borderColor: "var(--zst-border)" }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border backdrop-blur-md transition-colors zst-animate-glow ${
              isDark
                ? "bg-black/40 text-slate-100"
                : "bg-white/95 text-slate-900 shadow-sm"
            }`}
          >
            <ShieldCheck
              className="w-4 h-4 animate-pulse"
              style={{ color: accentTheme.accent }}
            />
            100% Placement Support • Puducherry&apos;s Premier IT Hub
          </div>

          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight transition-colors ${
              isDark
                ? "text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]"
                : "text-slate-950 drop-shadow-[0_2px_18px_rgba(255,255,255,0.95)]"
            }`}
          >
            <span className="inline-block zst-animate-fade-up">Learn. Build.</span>{" "}
            <span className="block mt-1 zst-text-gradient zst-shimmer-text">
              Get Placed in Top IT Companies.
            </span>
          </h1>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-7 flex flex-col items-center gap-3"
          >
            <button
              key={`${activeIdx}-${currentItem.group}-${currentItem.label}`}
              type="button"
              onClick={() => handleGo(currentItem.path)}
              className={`zst-ticker-pop inline-flex items-center gap-3 px-7 py-3 rounded-full border text-base sm:text-xl font-extrabold backdrop-blur-md transition-transform duration-300 hover:scale-105 cursor-pointer ${
                isDark ? currentItem.pillDark : currentItem.pillLight
              }`}
            >
              <span className="text-[11px] uppercase tracking-widest opacity-85 px-2.5 py-0.5 rounded-full border border-current/35">
                {currentItem.group}
              </span>
              <TickerIcon className="w-5 h-5 shrink-0" />
              <span>{currentItem.label}</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {["Courses", "Services", "Students", "Products"].map((groupName) => {
                const groupStart = tickerItems.findIndex(
                  (item) => item.group === groupName
                );
                const isGroupActive = currentItem.group === groupName;
                return (
                  <button
                    key={groupName}
                    type="button"
                    onClick={() => {
                      if (groupStart >= 0) setActiveIdx(groupStart);
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                      isGroupActive
                        ? isDark
                          ? "bg-white text-slate-950 border-white shadow-md"
                          : "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : isDark
                        ? "bg-slate-950/65 border-white/20 text-slate-200 hover:text-white"
                        : "bg-white/95 border-slate-300 text-slate-800 hover:text-slate-950"
                    }`}
                  >
                    {groupName}
                  </button>
                );
              })}
            </div>
          </div>

          <p
            className={`mt-6 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-semibold zst-animate-fade-up-delay-1 ${
              isDark
                ? "text-slate-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                : "text-slate-950 drop-shadow-[0_1px_12px_rgba(255,255,255,0.95)]"
            }`}
          >
            Hands-on coding labs, real-time projects, custom web &amp; cloud
            delivery, and placement drives built for students and businesses in
            Puducherry.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 zst-animate-fade-up-delay-2">
            <button
              type="button"
              onClick={() => handleGo("/services")}
              className="zst-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onEnquire}
              style={{ borderColor: "var(--zst-border)" }}
              className={`px-7 py-3.5 rounded-xl font-semibold border backdrop-blur-md hover:-translate-y-0.5 transition-all cursor-pointer ${
                isDark
                  ? "text-white bg-black/35 hover:bg-white/15"
                  : "text-slate-950 bg-white/95 hover:bg-white shadow-sm"
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: isDark
            ? accentTheme.surfaceDark
            : accentTheme.surfaceLight,
        }}
        className="py-8 px-6 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {campusNodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.title}
                style={{
                  backgroundColor: isDark
                    ? accentTheme.cardDark
                    : accentTheme.cardLight,
                  borderColor: "var(--zst-border)",
                }}
                className="p-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 flex items-start gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${node.color} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3
                    className={`font-bold text-sm ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {node.title}
                  </h3>
                  <p
                    className={`text-xs mt-0.5 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {node.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}