import React, { useState } from "react";
import { hiringPartners } from "../data/siteData";
import { useTheme } from "../context/ThemeContext";

const BRAND_ACCENTS = [
  { bg: "from-sky-600 to-blue-700", ring: "ring-sky-500/30" },
  { bg: "from-indigo-600 to-purple-700", ring: "ring-indigo-500/30" },
  { bg: "from-cyan-600 to-teal-700", ring: "ring-cyan-500/30" },
  { bg: "from-amber-600 to-orange-700", ring: "ring-amber-500/30" },
  { bg: "from-emerald-600 to-green-700", ring: "ring-emerald-500/30" },
  { bg: "from-rose-600 to-pink-700", ring: "ring-rose-500/30" },
];

// Simple Icons CDN with rich, dark brand hex colors (no #)
const COMPANY_ICON_CONFIG = {
  tcs: { slug: "tcs", color: "0A1D56" },
  "tata consultancy services": { slug: "tcs", color: "0A1D56" },
  infosys: { slug: "infosys", color: "005C9E" },
  wipro: { slug: "wipro", color: "341C53" },
  accenture: { slug: "accenture", color: "7500C0" },
  hcl: { slug: "hcl", color: "0050A0" },
  hcltech: { slug: "hcl", color: "0050A0" },
  "tech mahindra": { slug: "techmahindra", color: "B81E2B" },
  zoho: { slug: "zoho", color: "C8202B" },
  freshworks: { slug: "freshworks", color: "0F172A" },
  amazon: { slug: "amazon", color: "111827" },
  microsoft: { slug: "microsoft", color: "1D4ED8" },
  google: { slug: "google", color: "1D4ED8" },
  ibm: { slug: "ibm", color: "054ADA" },
  oracle: { slug: "oracle", color: "C71C14" },
  deloitte: { slug: "deloitte", color: "111827" },
  pwc: { slug: "pwc", color: "B91C1C" },
  ey: { slug: "ey", color: "1F2937" },
  kpmg: { slug: "kpmg", color: "00338D" },
  paypal: { slug: "paypal", color: "003087" },
  cisco: { slug: "cisco", color: "005073" },
  adobe: { slug: "adobe", color: "D40000" },
  nvidia: { slug: "nvidia", color: "4E8C00" },
  intel: { slug: "intel", color: "0054A6" },
  salesforce: { slug: "salesforce", color: "0070D2" },
  sap: { slug: "sap", color: "005E9C" },
  flipkart: { slug: "flipkart", color: "1D4ED8" },
  swiggy: { slug: "swiggy", color: "D95300" },
  zomato: { slug: "zomato", color: "B91C1C" },
  paytm: { slug: "paytm", color: "002970" },
  razorpay: { slug: "razorpay", color: "072654" },
  phonepe: { slug: "phonepe", color: "4A1D96" },
  meta: { slug: "meta", color: "0668E1" },
  netflix: { slug: "netflix", color: "B91C1C" },
  uber: { slug: "uber", color: "000000" },
  airbnb: { slug: "airbnb", color: "D92B4B" },
};

// Inline custom crisp SVGs for brands missing on Simple Icons CDN
function CustomBrandSvg({ normalized }) {
  if (normalized === "cognizant" || normalized === "cts") {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M15.6 5.2L9.4 12l6.2 6.8h4.2L13.6 12l6.2-6.8h-4.2z"
          fill="#0033A0"
        />
        <path
          d="M8.4 5.2L2.2 12l6.2 6.8h4.2L6.4 12l6.2-6.8H8.4z"
          fill="#1D4ED8"
        />
      </svg>
    );
  }

  if (normalized === "capgemini") {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M12.8 3.2c-2.6 1.2-5 3.6-5.8 6.4-.8 2.8.1 5.8 2.1 7.8 2 2 5 2.9 7.8 2.1 1.6-.4 3-1.3 4.1-2.5-2.1.5-4.3-.1-5.8-1.6-1.5-1.5-2.1-3.7-1.6-5.8.4-1.8 1.5-3.4 3-4.4-.9-.9-2.3-1.6-3.8-2z"
          fill="#005B8F"
        />
        <circle cx="17.5" cy="7.5" r="2.2" fill="#0070AD" />
      </svg>
    );
  }

  return null;
}

function getRealLogoUrl(name = "", explicitLogoUrl) {
  if (explicitLogoUrl) return explicitLogoUrl;
  const normalized = String(name).trim().toLowerCase();
  const config = COMPANY_ICON_CONFIG[normalized];
  if (config) {
    return `https://cdn.simpleicons.org/${config.slug}/${config.color}`;
  }
  const fallbackSlug = normalized.replace(/[^a-z0-9]/g, "");
  return fallbackSlug ? `https://cdn.simpleicons.org/${fallbackSlug}/1E293B` : null;
}

function getInitials(name = "") {
  const cleaned = String(name).trim();
  if (!cleaned) return "CO";
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getAccentIndex(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % BRAND_ACCENTS.length;
}

function PartnerLogoMark({ name, logoUrl, isDark }) {
  const [imgFailed, setImgFailed] = useState(false);
  const normalized = String(name).trim().toLowerCase();

  // Check custom inline SVGs first (Cognizant, Capgemini)
  const customSvg = CustomBrandSvg({ normalized });
  if (customSvg) {
    return (
      <span
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 p-1 ${
          isDark
            ? "bg-white shadow-sm ring-1 ring-white/20"
            : "bg-slate-100 border border-slate-200/80"
        }`}
      >
        {customSvg}
      </span>
    );
  }

  const resolvedUrl = getRealLogoUrl(name, logoUrl);

  if (resolvedUrl && !imgFailed) {
    return (
      <span
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 p-1.5 ${
          isDark
            ? "bg-white shadow-sm ring-1 ring-white/20"
            : "bg-slate-100 border border-slate-200/80"
        }`}
      >
        <img
          src={resolvedUrl}
          alt={`${name} logo`}
          className="w-full h-full object-contain contrast-125"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </span>
    );
  }

  // Fallback initials badge if real icon is unavailable
  const accent = BRAND_ACCENTS[getAccentIndex(name)];
  const initials = getInitials(name);

  return (
    <span
      aria-hidden="true"
      className={`relative w-8 h-8 rounded-lg bg-gradient-to-br ${accent.bg} ring-1 ${accent.ring} flex items-center justify-center shrink-0 shadow-sm`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
        <path
          d="M6 8.5C6 7.1 7.1 6 8.5 6H23.5C24.9 6 26 7.1 26 8.5V11"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="0.5"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {initials}
        </text>
      </svg>
      <span
        className={`w-1.5 h-1.5 rounded-full absolute -bottom-0.5 -right-0.5 ${
          isDark ? "bg-cyan-300 ring-2 ring-[#0e1430]" : "bg-indigo-600 ring-2 ring-white"
        }`}
      />
    </span>
  );
}

export default function HiringPartners() {
  const { isDark } = useTheme();

  return (
    <section
      className={`py-12 border-y transition-colors ${
        isDark ? "bg-[#0b112c] border-indigo-500/20" : "bg-slate-50 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <p
          className={`text-center text-sm uppercase tracking-widest font-semibold mb-6 ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Our Students Are Hired By Top Companies
        </p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {hiringPartners.map((partner, idx) => {
            const isObj = typeof partner === "object" && partner !== null;
            const companyName = isObj ? partner.name : partner;
            const logoUrl = isObj ? partner.logoUrl : undefined;
            const key = isObj ? partner.name : `${partner}-${idx}`;

            return (
              <div
                key={key}
                className={`group flex items-center gap-3 px-5 py-3 rounded-xl border font-bold tracking-wide text-sm md:text-base transition-all duration-200 hover:-translate-y-0.5 ${
                  isDark
                    ? "bg-[#0e1430] border-indigo-500/25 text-slate-100 hover:border-cyan-400/45"
                    : "bg-white border-slate-200 text-slate-900 shadow-sm hover:border-indigo-300"
                }`}
              >
                <PartnerLogoMark name={companyName} logoUrl={logoUrl} isDark={isDark} />
                <span>{companyName}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}