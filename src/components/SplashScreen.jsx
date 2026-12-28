import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const MODULES = [
  { key: "CODE", label: "Workspace" },
  { key: "LABS", label: "Practice" },
  { key: "CLOUD", label: "Projects" },
  { key: "CAREER", label: "Placement" },
];

export default function SplashScreen({
  duration = 2800,
  onFinish,
  brandTitle = "ZanvySoftTech",
}) {
  const [step, setStep] = useState(0); // 0..4
  const [progress, setProgress] = useState(0); // 0..1
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const onFinishRef = useRef(onFinish);
  const doneRef = useRef(false);
  const exitTimerRef = useRef(null);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const triggerExit = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setProgress(1);
    setStep(MODULES.length);
    setOpening(true);
    exitTimerRef.current = setTimeout(() => {
      setGone(true);
      onFinishRef.current?.();
    }, 680);
  };

  useEffect(() => {
    const start = performance.now();
    const span = Math.max(900, duration - 680);
    let raf = 0;

    const frame = (now) => {
      const ratio = Math.min(1, (now - start) / span);
      setProgress(ratio);
      setStep(Math.min(MODULES.length, Math.floor(ratio * (MODULES.length + 0.01))));

      if (ratio < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        triggerExit();
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [duration]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (gone) return null;

  const dashOffset = 100 - progress * 100;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${brandTitle}`}
      className="fixed inset-0 z-[999] flex flex-col justify-between overflow-hidden select-none"
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .zst-shutter { transition-duration: 150ms !important; }
        }
      `}</style>

      {/* Center Seam: Monogram Draw + Expanding Laser Line */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center transition-opacity duration-300 ${
          opening ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-[#090b10] border border-emerald-400/35 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
          <svg viewBox="0 0 40 40" fill="none" className="w-11 h-11">
            <path
              d="M9 11 H31 L9 29 H31"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 11 H31 L9 29 H31"
              pathLength="100"
              stroke="url(#zstStroke)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="100"
              strokeDashoffset={dashOffset}
            />
            <defs>
              <linearGradient id="zstStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Center Laser Seam */}
        <div className="fixed left-0 right-0 top-1/2 -translate-y-1/2 -z-10 flex justify-center">
          <div
            className="h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_14px_#34d399]"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
      </div>

      {/* Top Shutter */}
      <div
        className={`zst-shutter relative flex-1 bg-[#090b10] border-b border-white/10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-xl mx-auto h-full px-6 pt-10 pb-14 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span className="tracking-[0.2em] uppercase text-emerald-400/90">
              Puducherry
            </span>
            <button
              type="button"
              disabled={opening}
              onClick={triggerExit}
              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <span>skip</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Zanvy<span className="text-emerald-400">SoftTech</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400">
              Build skills that get you hired.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Shutter */}
      <div
        className={`zst-shutter relative flex-1 bg-[#0d1017] border-t border-white/10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-xl mx-auto h-full px-6 pt-14 pb-10 flex flex-col justify-between">
          {/* 4-Step Segmented Tiles */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {MODULES.map((mod, idx) => {
              const active = idx < step;
              const current = idx === step && progress < 1;
              return (
                <div
                  key={mod.key}
                  className={`rounded-xl border px-2 py-3 text-center transition-all duration-300 ${
                    active
                      ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.12)]"
                      : current
                      ? "bg-white/[0.06] border-cyan-400/50 text-white"
                      : "bg-white/[0.02] border-white/10 text-zinc-500"
                  }`}
                >
                  <div className="font-mono text-[10px] font-bold tracking-wider">
                    {mod.key}
                  </div>
                  <div className="mt-1 text-[10px] sm:text-xs opacity-80 truncate">
                    {mod.label}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center font-mono text-[11px] text-zinc-500">
            Press <kbd className="text-zinc-300">Enter</kbd> or{" "}
            <kbd className="text-zinc-300">Esc</kbd> to skip
          </p>
        </div>
      </div>
    </div>
  );
}