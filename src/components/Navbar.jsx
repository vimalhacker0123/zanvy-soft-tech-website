import React, { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowUpRight, Sparkles, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import ThemeColorSwitcher from "./ThemeColorSwitcher";
import { SERVICES_ITEMS, STUDENTS_ITEMS, PRODUCTS_ITEMS } from "../data/siteCatalog";

const DROPDOWN_MENUS = [
  { label: "Services", basePath: "/services", items: SERVICES_ITEMS },
  { label: "Students", basePath: "/students", items: STUDENTS_ITEMS },
  { label: "Products", basePath: "/products", items: PRODUCTS_ITEMS },
];

const HOME_ANCHOR_LINKS = [
  { name: "Courses", href: "/#courses" },
  { name: "Placements", href: "/#placements" },
  { name: "About", href: "/#why-us" },
  { name: "Contact", href: "/#contact" },
];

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

export default function Navbar({
  currentPath = "/",
  onNavigate,
  onEnquire,
}) {
  const { isDark, toggleTheme, accentTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = (label) => {
    clearCloseTimer();
    setOpenMenu(label);
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  };

  const go = (e, to) => {
    e.preventDefault();
    clearCloseTimer();
    setOpenMenu(null);
    setMobileOpen(false);
    if (typeof onNavigate === "function") {
      onNavigate(to);
    } else if (to.startsWith("/#")) {
      const id = to.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.history.pushState({}, "", to);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", onOutsideClick);
    };
  }, []);

  const linkClass = (active) =>
    `px-3 py-1.5 rounded-full text-sm font-semibold transition ${
      active
        ? isDark
          ? "bg-white/15 text-white ring-1 ring-white/25"
          : "bg-slate-900/10 text-slate-900 ring-1 ring-slate-900/15"
        : isDark
        ? "text-slate-300 hover:text-white hover:bg-white/5"
        : "text-slate-700 hover:text-slate-950 hover:bg-slate-900/5"
    }`;

  return (
    <header
      ref={navRef}
      style={{
        backgroundColor: isDark
          ? `${accentTheme.surfaceDark}f4`
          : `${accentTheme.surfaceLight}f5`,
        borderColor: "var(--zst-border)",
        boxShadow: `0 8px 30px -12px var(--zst-glow)`,
      }}
      className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300"
    >
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, var(--zst-primary), var(--zst-accent), var(--zst-secondary))`,
        }}
        className="h-[2.5px] w-full"
      />

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="relative w-11 h-11 p-1.5 rounded-xl zst-btn-primary flex items-center justify-center group-hover:scale-105 group-hover:-rotate-3 transition-all duration-300">
            <ZanvyLogoMark />
            <span
              style={{
                backgroundColor: accentTheme.accent,
                boxShadow: `0 0 0 2px ${isDark ? accentTheme.surfaceDark : accentTheme.surfaceLight}`,
              }}
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`text-xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Zanvy
              <span className="zst-text-gradient">SoftTech</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Puducherry
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          style={{
            backgroundColor: isDark ? accentTheme.cardDark : accentTheme.cardLight,
            borderColor: "var(--zst-border)",
          }}
          className="hidden xl:flex items-center gap-0.5 p-1 rounded-full border transition-colors"
        >
          <a
            href="/"
            onClick={(e) => go(e, "/")}
            className={linkClass(currentPath === "/")}
          >
            Home
          </a>

          {DROPDOWN_MENUS.map((menu) => {
            const isSectionActive = currentPath.startsWith(menu.basePath);
            const isOpen = openMenu === menu.label;

            return (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => openDropdown(menu.label)}
                onMouseLeave={scheduleCloseDropdown}
              >
                <div className="flex items-center">
                  <a
                    href={menu.basePath}
                    onClick={(e) => go(e, menu.basePath)}
                    className={linkClass(isSectionActive)}
                  >
                    {menu.label}
                  </a>
                  <button
                    type="button"
                    aria-label={`${menu.label} submenu`}
                    onClick={() => setOpenMenu(isOpen ? null : menu.label)}
                    className={`p-0.5 cursor-pointer ${
                      isDark
                        ? "text-slate-300 hover:text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div
                    onMouseEnter={() => openDropdown(menu.label)}
                    onMouseLeave={scheduleCloseDropdown}
                    className="absolute left-0 top-full pt-2 w-72 z-[60]"
                  >
                    <div
                      style={{
                        backgroundColor: isDark ? accentTheme.cardDark : "#ffffff",
                        borderColor: "var(--zst-border)",
                      }}
                      className="rounded-2xl border p-2 shadow-2xl"
                    >
                      <a
                        href={menu.basePath}
                        onClick={(e) => go(e, menu.basePath)}
                        className={`block px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider mb-1 ${
                          isSectionActive
                            ? isDark
                              ? "text-white bg-white/10"
                              : "text-slate-900 bg-slate-100"
                            : isDark
                            ? "text-slate-400 hover:text-white"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        All {menu.label}
                      </a>
                      {menu.items.map((item) => {
                        const target = `${menu.basePath}/${item.slug}`;
                        const isItemActive = currentPath === target;
                        return (
                          <a
                            key={item.slug}
                            href={target}
                            onClick={(e) => go(e, target)}
                            className={`block px-3.5 py-2.5 rounded-xl text-sm transition ${
                              isItemActive
                                ? isDark
                                  ? "bg-white/15 text-white font-semibold"
                                  : "bg-slate-900/10 text-slate-900 font-semibold"
                                : isDark
                                ? "text-slate-200 hover:bg-white/10"
                                : "text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            {item.title}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {HOME_ANCHOR_LINKS.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                isDark
                  ? "text-slate-300 hover:text-white hover:bg-white/5"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-900/5"
              }`}
            >
              {l.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEnquire}
            className="group relative inline-flex items-center gap-2 overflow-hidden px-5 py-2.5 rounded-full text-sm font-semibold text-white zst-btn-primary hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <Sparkles className="w-3.5 h-3.5 text-white/90" />
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <ThemeColorSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Navy Dark Mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
            style={{
              backgroundColor: isDark ? accentTheme.cardDark : accentTheme.cardLight,
              borderColor: "var(--zst-border)",
            }}
            className={`group w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
              isDark ? "text-amber-300" : "text-slate-800"
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 transition-transform group-hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 transition-transform group-hover:-rotate-12" />
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="xl:hidden flex items-center gap-2">
          <ThemeColorSwitcher />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{
              backgroundColor: isDark ? accentTheme.cardDark : accentTheme.cardLight,
              borderColor: "var(--zst-border)",
            }}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer ${
              isDark ? "text-amber-300" : "text-slate-800"
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            style={{
              backgroundColor: isDark ? accentTheme.cardDark : accentTheme.cardLight,
              borderColor: "var(--zst-border)",
            }}
            className={`p-2.5 rounded-xl border cursor-pointer ${
              isDark ? "text-slate-200" : "text-slate-800"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: isDark ? accentTheme.surfaceDark : accentTheme.surfaceLight,
            borderColor: "var(--zst-border)",
          }}
          className="xl:hidden px-6 pb-6 pt-3 border-t space-y-2 transition-colors"
        >
          <a
            href="/"
            onClick={(e) => go(e, "/")}
            className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
              isDark ? "text-slate-200 hover:bg-white/5" : "text-slate-800 hover:bg-slate-100"
            }`}
          >
            Home
          </a>

          {DROPDOWN_MENUS.map((menu) => {
            const expanded = mobileAccordion === menu.label;
            return (
              <div
                key={menu.label}
                style={{
                  backgroundColor: isDark ? accentTheme.cardDark : accentTheme.cardLight,
                  borderColor: "var(--zst-border)",
                }}
                className="rounded-xl border"
              >
                <div className="flex items-center justify-between px-4 py-2.5">
                  <a
                    href={menu.basePath}
                    onClick={(e) => go(e, menu.basePath)}
                    className={`text-sm font-semibold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {menu.label}
                  </a>
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(expanded ? null : menu.label)}
                    className={`p-1 cursor-pointer ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {expanded && (
                  <div className="px-3 pb-3 space-y-1">
                    {menu.items.map((item) => {
                      const target = `${menu.basePath}/${item.slug}`;
                      return (
                        <a
                          key={item.slug}
                          href={target}
                          onClick={(e) => go(e, target)}
                          className={`block px-3 py-2 rounded-lg text-xs ${
                            isDark
                              ? "text-slate-300 hover:bg-white/10"
                              : "text-slate-700 hover:bg-slate-200/70"
                          }`}
                        >
                          {item.title}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {HOME_ANCHOR_LINKS.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                isDark ? "text-slate-300 hover:bg-white/5" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {l.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquire?.();
            }}
            className="mt-2 w-full py-3 rounded-xl zst-btn-primary text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Enquire Now
          </button>
        </div>
      )}
    </header>
  );
}