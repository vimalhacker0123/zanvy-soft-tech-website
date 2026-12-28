import React, { useEffect, useState } from "react";
import { Sparkles, Code2, Cpu, Cloud, CheckCircle2 } from "lucide-react";

const BOOT_PHASES = [
  { label: "Workspace Canvas", icon: Code2 },
  { label: "Accent Engine", icon: Sparkles },
  { label: "Cloud & Courses", icon: Cloud },
  { label: "Placement Hub", icon: Cpu },
];

export default function SplashScreen({ duration = 3800, onFinish }) {
  const [closing, setClosing] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(
        100,
        Math.round((elapsed / Math.max(600, duration - 250)) * 100)
      );
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const fadeTimer = setTimeout(
      () => setClosing(true),
      Math.max(400, duration - 450)
    );
    const doneTimer = setTimeout(() => {
      onFinish?.();
    }, duration);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onFinish]);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;
  const activePhaseIdx = Math.min(
    BOOT_PHASES.length - 1,
    Math.floor((progress / 100) * BOOT_PHASES.length)
  );

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading ZanvySoftTech"
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-[#050818] text-white px-6 overflow-hidden transition-opacity duration-500 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <style>{`
        @keyframes zstAuroraShift {
          0%, 100% { transform: translate(-8%, -6%) scale(1); }
          50% { transform: translate(8%, 6%) scale(1.12); }
        }
        @keyframes zstSatelliteSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes zstFloatSoft {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
      `}</style>

      {/* Aurora Mesh Background */}
      <div
        aria-hidden="true"
        style={{ animation: "zstAuroraShift 7s ease-in-out infinite" }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        style={{ animation: "zstAuroraShift 9s ease-in-out infinite reverse" }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-cyan-500/25 blur-3xl"
      />

      {/* Glass Showcase Card */}
      <div
        style={{ animation: "zstFloatSoft 3.4s ease-in-out infinite" }}
        className="relative w-full max-w-md rounded-[2rem] border border-white/15 bg-white/[0.06] backdrop-blur-2xl p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] text-center"
      >
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-cyan-400/15 border border-cyan-300/30 text-cyan-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Puducherry IT Hub
        </div>

        {/* Circular SVG Ring + Orbiting Satellite + Z Core */}
        <div className="relative mx-auto mt-6 w-32 h-32 flex items-center justify-center">
          <svg
            viewBox="0 0 112 112"
            className="w-full h-full -rotate-90"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="zstRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="55%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="5"
            />
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke="url(#zstRingGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>

          {/* Orbiting Dot */}
          <div
            aria-hidden="true"
            style={{ animation: "zstSatelliteSpin 3.2s linear infinite" }}
            className="pointer-events-none absolute inset-1"
          >
            <span className="block mx-auto w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
          </div>

          {/* Center Brand Mark */}
          <div className="absolute w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 flex flex-col items-center justify-center shadow-lg">
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
              <path
                d="M6.5 7H25.5V11.4L12.6 20.6H25.5V25H6.5V20.6L19.4 11.4H6.5V7Z"
                fill="#ffffff"
              />
            </svg>
            <span className="text-[10px] font-bold text-cyan-100 leading-none">
              {progress}%
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight">
          Zanvy<span className="text-cyan-400">SoftTech</span>
        </h1>
        <p className="mt-1 text-xs text-slate-300">
          Learn. Build. Get Placed in Top IT Companies.
        </p>

        {/* 2x2 Live Module Chips */}
        <div className="mt-6 grid grid-cols-2 gap-2 text-left">
          {BOOT_PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            const done = idx < activePhaseIdx || progress === 100;
            const active = idx === activePhaseIdx && progress < 100;
            return (
              <div
                key={phase.label}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                  active
                    ? "bg-cyan-500/20 border-cyan-300/60 text-white"
                    : done
                    ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-200"
                    : "bg-white/[0.03] border-white/10 text-slate-400"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Icon className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                )}
                <span className="truncate">{phase.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}