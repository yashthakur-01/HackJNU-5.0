"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowDown, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Edition Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/35 bg-[#140b06]/75 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(245,158,11,0.25)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-amber-300 font-['Rajdhani',sans-serif]">
            School of Engineering, JNU Presents
          </span>
        </motion.div>

        {/* Dune Movie Title with Dune Rise Font */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2"
        >
          <h1 className="font-dune text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.24em] text-[#fff4e8] text-glow-dune drop-shadow-[0_4px_30px_rgba(245,158,11,0.6)]">
            HACKJNU
          </h1>
          <div className="text-3xl sm:text-4xl md:text-5xl font-sans tracking-[0.35em] text-amber-400 font-bold text-glow-spice">
            5.0
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-[#d4a373] tracking-[0.26em] uppercase font-['Rajdhani',sans-serif] font-medium max-w-2xl"
        >
          JNU&apos;s Annual Flagship Hackathon
        </motion.p>

        {/* Event Stats Badges */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#e6cbb3]"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span className="tracking-wider uppercase font-semibold">Dates: TBA</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="tracking-wider uppercase font-semibold">JNU, New Delhi</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="tracking-wider uppercase font-semibold">24-Hour Hackathon</span>
          </div>
        </motion.div>

        {/* Call To Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="https://hackjnu40.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="dune-btn-solid px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.22em] text-white flex items-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(245,158,11,0.6)]"
          >
            <span>Register Interest</span>
            <span className="text-amber-200">↗</span>
          </a>

          <a
            href="#about"
            className="dune-btn-outline px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#d4a373] hover:text-amber-300"
          >
            Explore Arrakis
          </a>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-amber-400/80 hover:text-amber-400 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-['Rajdhani',sans-serif]">
          Scroll To Awaken
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-amber-400" />
        </motion.div>
      </motion.a>
    </section>
  );
}
