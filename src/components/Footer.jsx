import React from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

function ZanvyLogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="w-full h-full drop-shadow-[0_2px_8px_rgba(6,182,212,0.4)]"
    >
      <path
        d="M6.5 7H25.5V11.4L12.6 20.6H25.5V25H6.5V20.6L19.4 11.4H6.5V7Z"
        fill="#ffffff"
      />
      <path
        d="M21.5 7H25.5V11"
        stroke="#67e8f9"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#050816" }}
      className="mt-16 border-t border-indigo-500/20 pt-14 pb-8 text-slate-300"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 p-1.5 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/30">
              <ZanvyLogoMark />
            </div>
            <span className="text-xl font-bold text-white">
              Zanvy<span className="text-cyan-400">SoftTech</span>
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Puducherry&apos;s trusted IT Training &amp; Placement Institute
            empowering students with real-time coding skills and guaranteed
            interview opportunities.
          </p>
          <div className="flex gap-4 mt-5">
            <a
              href="https://wa.me/919047644039"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center hover:bg-emerald-500 hover:text-white hover:scale-105 transition-all"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
            <a
              href="https://www.instagram.com/zanvysofttechofficial/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 rounded-xl bg-pink-500/15 text-pink-400 flex items-center justify-center hover:bg-pink-500 hover:text-white hover:scale-105 transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-bold text-white text-base mb-4">Contact Info</h3>
          <p className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
            No. 5A, Sengunthar Street, New Bus Stand Opposite, Puducherry -
            605001
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
            +91 9047644039, 8015273600
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
            <a
              href="mailto:zanvytech@gmail.com"
              className="hover:text-cyan-300 transition-colors"
            >
              zanvytech@gmail.com
            </a>
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white text-base mb-4">Location Map</h3>
          <div className="rounded-xl overflow-hidden border border-indigo-500/25 h-40">
            <iframe
              title="ZanvySoftTech Location"
              src="https://www.google.com/maps?q=Puducherry,India&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-indigo-500/15 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ZanvySoftTech. All rights reserved.
      </div>
    </footer>
  );
}