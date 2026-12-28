import React, { useState, useEffect } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import Placements from "./components/Placements";
import HiringPartners from "./components/HiringPartners";
import Trainers from "./components/Trainers";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import EnquiryForm from "./components/EnquiryForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import FloatingContactButtons from "./components/FloatingContactButtons";
import CatalogPage from "./pages/CatalogPage";
import {
  SERVICES_ITEMS,
  STUDENTS_ITEMS,
  PRODUCTS_ITEMS,
} from "./data/siteCatalog";

function parseRoute(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  const parts = clean.split("/").filter(Boolean);

  if (parts[0] === "services") {
    return {
      section: "services",
      title: "Services",
      basePath: "/services",
      items: SERVICES_ITEMS,
      slug: parts[1] || null,
    };
  }
  if (parts[0] === "students") {
    return {
      section: "students",
      title: "Students",
      basePath: "/students",
      items: STUDENTS_ITEMS,
      slug: parts[1] || null,
    };
  }
  if (parts[0] === "products") {
    return {
      section: "products",
      title: "Products",
      basePath: "/products",
      items: PRODUCTS_ITEMS,
      slug: parts[1] || null,
    };
  }

  return { section: "home", slug: null };
}

function SiteShell() {
  const { isDark, accentTheme } = useTheme();
  const [showSplash, setShowSplash] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("Java Full Stack");
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname || "/" : "/"
  );

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (to) => {
    if (!to) return;

    // Normalize home links
    if (to === "/" || to === "/home" || to === "#home") {
      if (window.location.pathname !== "/") {
        window.history.pushState({}, "", "/");
      }
      setCurrentPath("/");
      requestAnimationFrame(() => {
        const homeEl = document.getElementById("home");
        if (homeEl) {
          homeEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      return;
    }

    // Handle anchor links like "/#contact" or "#contact"
    if (to.startsWith("/#") || to.startsWith("#")) {
      const hashId = to.replace(/^\/?#/, "");
      if (currentPath !== "/") {
        window.history.pushState({}, "", "/");
        setCurrentPath("/");
        setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: "smooth" });
        }, 80);
      } else {
        document.getElementById(hashId)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const normalized = to.replace(/\/+$/, "") || "/";
    if (normalized !== currentPath) {
      window.history.pushState({}, "", normalized);
      setCurrentPath(normalized);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openModalWithCourse = (course = "Java Full Stack") => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  const route = parseRoute(currentPath);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section"));
    if (!sections.length) return;

    sections.forEach((sec, i) => {
      if (sec.id !== "home") {
        sec.classList.add("zst-reveal");
        if (i === 1) sec.classList.add("is-visible");
      }
    });

    if (typeof IntersectionObserver === "undefined") {
      sections.forEach((sec) => sec.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((sec) => {
      if (sec.id !== "home" && !sec.classList.contains("is-visible")) {
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, [currentPath, route.section]);

  return (
    <>
      {showSplash && (
        <SplashScreen duration={3800} onFinish={() => setShowSplash(false)} />
      )}

      <div
        style={{
          backgroundColor: isDark
            ? accentTheme.surfaceDark
            : accentTheme.surfaceLight,
          color: isDark ? "#f1f5f9" : "#0f172a",
          borderColor: "var(--zst-border)",
        }}
        className="min-h-screen flex flex-col transition-colors duration-300"
      >
        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          onEnquire={() => openModalWithCourse()}
        />

        <main key={currentPath} className="flex-1 zst-animate-fade-up">
          {route.section === "home" ? (
            <>
              <Hero
                onEnquire={() => openModalWithCourse()}
                onExploreServices={() => navigate("/services")}
                onNavigate={navigate}
              />
              <Stats />
              <Courses onSelectCourse={openModalWithCourse} />
              <WhyChooseUs />
              <Placements />
              <HiringPartners />
              <Trainers />
              <Testimonials />
              <Gallery />
              <EnquiryForm />
              <FAQ />
            </>
          ) : (
            <CatalogPage
              sectionTitle={route.title}
              basePath={route.basePath}
              items={route.items}
              activeSlug={route.slug}
              onNavigate={navigate}
              onEnquire={(itemTitle) =>
                openModalWithCourse(itemTitle || "Others")
              }
            />
          )}
        </main>

        <Footer onNavigate={navigate} />

        <ContactModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultCourse={selectedCourse}
        />

        <FloatingContactButtons />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SiteShell />
    </ThemeProvider>
  );
}