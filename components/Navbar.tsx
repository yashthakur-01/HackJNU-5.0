"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { sectionsMeta } from "./ParallaxBackgroundManager";

const navItems = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Themes", id: "themes" },
  { name: "Timeline", id: "timeline" },
  { name: "Prizes", id: "prizes" },
  { name: "Rules", id: "rules" },
  { name: "Organizers", id: "organizers" },
  { name: "FAQ", id: "faq" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 30);

      const viewportMid = scrollY + window.innerHeight * 0.4;
      for (let i = sectionsMeta.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionsMeta[i].id);
        if (el && viewportMid >= el.offsetTop) {
          setActiveSection(sectionsMeta[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090604]/85 backdrop-blur-xl border-b border-amber-500/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Dune Logo with authentic Dune Rise typography */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-amber-500/40 group-hover:border-amber-400 rotate-45 transition-transform duration-700 group-hover:rotate-180" />
            <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-amber-600 to-orange-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]" />
          </div>
          <div className="flex flex-col">
            <span className="font-dune text-base sm:text-lg font-bold tracking-[0.2em] text-[#f5e6d3] group-hover:text-amber-400 transition-colors">
              HACKJNU <span className="text-amber-500 font-sans font-bold">5.0</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav Items with BRIGHT GLOWING UNDERLINE */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-amber-300 font-bold"
                    : "text-[#c29d7d] hover:text-amber-300"
                }`}
                style={{ fontFamily: "var(--font-rajdhani, sans-serif)" }}
              >
                <span>{item.name}</span>

                {/* Bright Glowing Active Underline matching the theme design */}
                {isActive && (
                  <motion.div
                    layoutId="activeSectionGlow"
                    className="absolute -bottom-1 left-2 right-2 h-[2.5px] rounded-full active-nav-glow"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="https://hackjnu40.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="dune-btn-solid px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.16em] text-white flex items-center gap-1.5 cursor-pointer shadow-[0_0_20px_rgba(230,126,34,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.7)]"
          >
            <span>Register Interest</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-200" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-amber-400 hover:bg-amber-500/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#090604]/95 border-b border-amber-500/30 backdrop-blur-2xl px-6 py-6"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm uppercase tracking-[0.2em] py-2 border-b border-amber-900/40 flex items-center justify-between ${
                    activeSection === item.id ? "text-amber-400 font-bold" : "text-[#dfc5af]"
                  }`}
                >
                  <span>{item.name}</span>
                  {activeSection === item.id && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                  )}
                </a>
              ))}
              <a
                href="https://hackjnu40.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="dune-btn-solid mt-4 py-3 rounded-full text-xs text-center font-bold uppercase tracking-[0.16em] text-white flex items-center justify-center gap-2"
              >
                <span>Register Interest</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
