import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiArrowUpRight } from "react-icons/fi";

import OverlayMenu from "./OverlayMenu";
import Logo from "../assets/Logo.png";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const manualScrollTimerRef = useRef(null);
  const isManualScrollingRef = useRef(false);

  const syncUrlHash = useCallback((sectionId) => {
    if (!sectionId || typeof window === "undefined") return;
    const nextHash = `#${sectionId}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, []);

  const updateActiveSection = useCallback(() => {
    if (isManualScrollingRef.current) return;

    const trackedIds = [
      ...navLinks.map((l) => l.href.replace("#", "")),
      "contact",
    ];
    const sections = trackedIds
      .map((id) => {
        const el = document.getElementById(id);
        return el ? { id, el } : null;
      })
      .filter(Boolean);

    if (!sections.length) return;

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    let resolvedId = sections[0].id;

    // 1. Near top of page -> Home
    if (scrollY < 80) {
      resolvedId = "home";
    } else if (docHeight > 0 && scrollY + viewportHeight >= docHeight - 50) {
      // 2. Near bottom of page -> Last section (Contact if present, else last nav section)
      resolvedId = sections[sections.length - 1].id;
    } else {
      // 3. Trigger line below fixed navbar
      const triggerLine = scrollY + 180;
      for (let i = 0; i < sections.length; i++) {
        const { id, el } = sections[i];
        const sectionTop = el.getBoundingClientRect().top + scrollY;

        if (sectionTop <= triggerLine) {
          resolvedId = id;
        } else {
          break;
        }
      }
    }

    setActiveSection(resolvedId);
    syncUrlHash(resolvedId);
  }, [syncUrlHash]);

  useEffect(() => {
    let rafId = null;

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateActiveSection();
        rafId = null;
      });
    };

    updateActiveSection();
    const initTimer = window.setTimeout(updateActiveSection, 250);

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (manualScrollTimerRef.current) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [updateActiveSection]);

  const handleNavigation = (sectionId) => {
    if (sectionId) {
      setActiveSection(sectionId);
      syncUrlHash(sectionId);
      isManualScrollingRef.current = true;

      if (sectionId === "home") {
        const homeEl = document.getElementById("home");
        if (homeEl) {
          homeEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }

      if (manualScrollTimerRef.current) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
      manualScrollTimerRef.current = window.setTimeout(() => {
        isManualScrollingRef.current = false;
        updateActiveSection();
      }, 750);
    }
    setMenuOpen(false);
  };

  const isContactActive = activeSection === "contact";

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed left-0 top-0 z-50 w-full px-3 pt-1.5 sm:px-6 sm:pt-2"
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#080d1b]/65 px-4 py-3 shadow-[0_8px_35px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:px-6">
          {/* Top Glow */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigation("home");
            }}
            aria-label="Ankit Kumar — Go to homepage"
            className="group relative z-20 flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-[#080d1b]/95 p-0.5 shadow-[0_0_18px_rgba(0,212,255,0.16)] transition-colors duration-300 group-hover:border-cyan-400/65 sm:h-12 sm:w-12"
            >
              <img
                src={Logo}
                alt="Ankit Kumar Logo"
                className="h-full w-full scale-125 object-contain transition-transform duration-300 group-hover:scale-135"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl bg-cyan-400/15 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
              />
            </motion.div>

            <div className="hidden sm:flex sm:flex-col sm:leading-none">
              <span className="text-lg font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-cyan-200 md:text-xl">
                Ankit<span className="text-cyan-400">.</span>
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[2.2px] text-slate-400 uppercase transition-colors duration-300 group-hover:text-cyan-300/80">
                FULL STACK DEVELOPER
              </span>
            </div>
          </a>

          {/* Desktop Navigation Hyperlinks */}
          <div className="hidden items-start lg:flex">
            <div className="flex items-start gap-3.5 px-2 pt-0.5 xl:gap-5">
              {navLinks.map((link, index) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleNavigation(sectionId)}
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.05,
                      duration: 0.3,
                    }}
                    className="group relative flex flex-col items-center text-xs font-medium"
                  >
                    {/* Hanging Line */}
                    <span
                      className={`mb-2 h-4 w-px transition-all duration-300 ${
                        isActive
                          ? "bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                          : "bg-gradient-to-b from-cyan-400/0 via-cyan-400/50 to-cyan-400/80"
                      }`}
                    />

                    {/* Hyperlink Text */}
                    <span
                      className={`whitespace-nowrap transition-all duration-300 ${
                        isActive
                          ? "font-semibold text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                          : "text-white/75 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                      }`}
                    >
                      {link.name}
                    </span>

                    {/* Active Underline Glow */}
                    <span
                      className={`mt-1 h-[2px] rounded-full bg-cyan-400 transition-all duration-300 ${
                        isActive
                          ? "w-full shadow-[0_0_10px_rgba(34,211,238,0.95)]"
                          : "w-0 group-hover:w-full"
                      }`}
                    />

                    {/* Hanging Dot */}
                    <span
                      className={`absolute -top-0.5 h-1.5 w-1.5 rounded-full bg-cyan-300 transition-opacity duration-300 ${
                        isActive
                          ? "opacity-100 shadow-[0_0_10px_rgba(34,211,238,1)]"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="relative z-20 flex items-center gap-2.5 sm:gap-3">
            {/* Desktop Reach Out / Contact CTA */}
            <a
              href="#contact"
              onClick={() => handleNavigation("contact")}
              className={`hidden items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 md:flex ${
                isContactActive
                  ? "scale-[1.03] ring-2 ring-cyan-300/80 shadow-[0_0_28px_rgba(34,211,238,0.55)]"
                  : "hover:shadow-[0_0_25px_rgba(168,85,247,0.45)]"
              }`}
            >
              Reach Out
              <FiArrowUpRight size={17} />
            </a>

            {/* Mobile / Tablet Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open mobile menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/15 via-[#091124] to-purple-500/15 text-xl text-cyan-200 shadow-[0_0_14px_rgba(0,212,255,0.2)] transition duration-300 hover:scale-105 hover:border-cyan-300 hover:text-white active:scale-95 lg:hidden"
            >
              <FiMenu />
            </button>

            {/* Mobile Contact */}
            <a
              href="#contact"
              onClick={() => handleNavigation("contact")}
              aria-label="Contact me"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xl transition duration-300 hover:scale-105 active:scale-95 md:hidden ${
                isContactActive
                  ? "border-pink-300/90 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.75)]"
                  : "border-pink-400/45 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 text-pink-200 shadow-[0_0_14px_rgba(236,72,153,0.28)] hover:border-pink-300/80 hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 hover:text-white hover:shadow-[0_0_18px_rgba(168,85,247,0.6)]"
              }`}
            >
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Mobile / Tablet Overlay Menu */}
      <div className="lg:hidden">
        <OverlayMenu
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          links={navLinks}
          activeSection={activeSection}
        />
      </div>
    </>
  );
}