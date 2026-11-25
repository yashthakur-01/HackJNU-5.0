"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowDown, Sparkles } from "lucide-react";
import VaporType from "./VaporType";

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

        {/* Dune Movie Title with EXACT ReactBits Pro Vapor Type Engine */}
        <div className="space-y-4 my-2 flex flex-col items-center">
          <h1 className="font-dune text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.24em] text-[#fff4e8] text-glow-dune drop-shadow-[0_4px_30px_rgba(245,158,11,0.6)]">
            <VaporType
              words={["HACKJNU"]}
              color="#fff4e8"
              vaporColor="#f59e0b"
              density={1.2}
              spread={1.5}
              rise={1.2}
              turbulence={0.9}
              diffusion={0.4}
              grain={1.2}
              stagger={0.7}
              condense={1.8}
              hold={2.8}
              dissolve={2.0}
              loop={true}
              interactive={true}
              breath={1.2}
              breathRadius={0.9}
              className="font-dune"
            />
          </h1>
          <div className="text-3xl sm:text-4xl md:text-5xl font-sans tracking-[0.35em] text-amber-400 font-bold text-glow-spice">
            <VaporType
              words={["5.0"]}
              color="#fbbf24"
              vaporColor="#ff6200"
              density={1.0}
              spread={1.2}
              rise={1.0}
              turbulence={0.8}
              diffusion={0.35}
              condense={1.5}
              hold={3.0}
              dissolve={1.8}
              loop={true}
              interactive={true}
              breath={1.0}
            />
          </div>
        </div>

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
