import React from "react";
import { Phone, MessageCircle } from "lucide-react";

const PHONE_NUMBER = "+919047644039";
const WHATSAPP_URL =
  "https://wa.me/919047644039?text=Hi%20ZanvySoftTech%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services%20and%20courses.";

export default function FloatingContactButtons() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed right-5 bottom-6 z-50 flex flex-col gap-4"
    >
      {/* WhatsApp Button — Large + Continuous Highlight */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Us"
        className="group relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-700 ring-2 ring-emerald-300/80 ring-offset-2 ring-offset-[#070b1e]/80 text-white shadow-[0_0_28px_rgba(16,185,129,0.75)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-emerald-300/80 animate-ping opacity-75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-emerald-400/35 zst-animate-glow"
        />
        <MessageCircle className="relative z-10 w-8 h-8 stroke-[2.3]" />
        <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-lg bg-emerald-950/95 border border-emerald-400/60 px-3 py-1.5 text-xs font-bold text-emerald-200 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl">
          WhatsApp
        </span>
      </a>

      {/* Call Button — Large + Continuous Highlight */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        aria-label="Call ZanvySoftTech"
        title="Call +91 9047644039"
        className="group relative w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 via-indigo-600 to-violet-700 ring-2 ring-cyan-300/80 ring-offset-2 ring-offset-[#070b1e]/80 text-white shadow-[0_0_28px_rgba(56,189,248,0.72)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-cyan-300/75 animate-pulse opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-cyan-400/30 zst-animate-glow"
        />
        <Phone className="relative z-10 w-7 h-7 stroke-[2.3]" />
        <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-lg bg-slate-950/95 border border-cyan-400/60 px-3 py-1.5 text-xs font-bold text-cyan-200 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl">
          Call Now
        </span>
      </a>
    </div>
  );
}