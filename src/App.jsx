import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PageIntro from "./components/PageIntro";
import HomePopupCards from "./HomePopupCards";
import ChatBot from "./ChatBot";

const AboutSection = lazy(() => import("./components/AboutSection"));
const SkillsSection = lazy(() => import("./components/SkillsSection"));
const WhyHireSection = lazy(() => import("./components/WhyHireSection"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const CaseStudiesSection = lazy(() => import("./components/CaseStudiesSection"));
const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const EducationSection = lazy(() => import("./components/EducationSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const Footer = lazy(() => import("./components/Footer"));

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "why-hire",
  "experience",
  "case-studies",
  "projects",
  "education",
  "contact",
];

function SectionSkeleton({ minHeight = 340 }) {
  return (
    <div className="section-skeleton" style={{ minHeight }} aria-hidden="true">
      <div className="sw">
        <div className="skel-line skel-sm" />
        <div className="skel-line skel-lg" />
        <div className="skel-grid">
          <div className="skel-card" />
          <div className="skel-card" />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return window.localStorage.getItem("portfolio-theme") || "light";
  });
  const [activeSection, setActiveSection] = useState("hero");
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const lenisRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    function updateActiveSection() {
      const scrollPos = window.scrollY + 140;
      let current = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const handleNavigate = useCallback((href) => {
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleToast = useCallback((message, type = "success") => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ show: true, message, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PageIntro />

      <div
        id="toast"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`${toast.type === "error" ? "te" : "ts"}${toast.show ? " show" : ""}`}
      >
        <span className="tico" aria-hidden="true">
          {toast.type === "error" ? "❌" : "✅"}
        </span>
        <span id="tmsg">{toast.message}</span>
      </div>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero theme={theme} onNavigate={handleNavigate} />

        <Suspense fallback={<SectionSkeleton minHeight={360} />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={420} />}>
          <SkillsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={320} />}>
          <WhyHireSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={420} />}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={780} />}>
          <CaseStudiesSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={520} />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={420} />}>
          <EducationSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton minHeight={420} />}>
          <ContactSection onToast={handleToast} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      <HomePopupCards onNavigate={handleNavigate} />
      <ChatBot />
    </MotionConfig>
  );
}

export default App;
