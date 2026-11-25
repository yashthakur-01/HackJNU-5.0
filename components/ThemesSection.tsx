"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  Cpu,
  Leaf,
  Brain,
  ShieldCheck,
  Radio,
  Boxes,
  Sparkles,
} from "lucide-react";

const themes = [
  {
    icon: Landmark,
    title: "Governance",
    desc: "Tech for better public systems, citizen services, and data-driven policies.",
    tag: "Civic Tech",
  },
  {
    icon: Cpu,
    title: "Smart Infrastructure",
    desc: "Intelligent, sustainable, resilient urban architecture and connected urban spaces.",
    tag: "Urban IoT",
  },
  {
    icon: Leaf,
    title: "Climate Tech",
    desc: "Clean energy optimization, carbon tracking, and solutions for a sustainable planet.",
    tag: "Green Tech",
  },
  {
    icon: Brain,
    title: "Generative AI",
    desc: "Harness LLMs, autonomous agents, and multi-modal models to augment human capabilities.",
    tag: "NextGen AI",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Secure protocols, zero-trust frameworks, anomaly detection, and decentralized privacy.",
    tag: "SecOps",
  },
  {
    icon: Radio,
    title: "Rural IoT",
    desc: "Connected sensor networks, precision agriculture, and last-mile connectivity systems.",
    tag: "Smart Agri",
  },
  {
    icon: Boxes,
    title: "Blockchain",
    desc: "Decentralized consensus, verifiable credentials, DeFi, and transparent provenance.",
    tag: "Web3",
  },
  {
    icon: Sparkles,
    title: "Open Innovation",
    desc: "Unconventional solutions, moonshots, hardware hacks, and cross-domain mashups.",
    tag: "Moonshots",
  },
];

export default function ThemesSection() {
  return (
    <section
      id="themes"
      className="relative min-h-screen w-full py-28 flex items-center justify-center z-10"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-2 font-['Rajdhani',sans-serif]"
          >
            <span>Tracks & Challenges</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            THEMES
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#d4a373] tracking-[0.16em] uppercase font-['Rajdhani',sans-serif]"
          >
            Explore diverse problem spaces and build impactful, world-class solutions.
          </motion.p>
        </div>

        {/* 8 Themes Grid matching the 4x2 mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {themes.map((theme, idx) => {
            const Icon = theme.icon;
            return (
              <motion.div
                key={theme.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="dune-panel rounded-2xl p-6 flex flex-col justify-between group cursor-default relative overflow-hidden"
              >
                {/* Subtle Amber Glow Accent in Card Top Right */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-bl-full pointer-events-none group-hover:bg-amber-500/25 transition-all duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center group-hover:bg-amber-500/30 group-hover:border-amber-400 transition-colors shadow-[0_0_15px_rgba(230,126,34,0.2)]">
                      <Icon className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-300 font-['Rajdhani',sans-serif] font-bold">
                      {theme.tag}
                    </span>
                  </div>

                  <h3 className="font-dune text-sm sm:text-base font-bold tracking-[0.14em] text-[#f7e6d5] group-hover:text-amber-400 transition-colors uppercase">
                    {theme.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#c4a68e] font-['Rajdhani',sans-serif] leading-relaxed">
                    {theme.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-900/35 flex items-center justify-between text-xs text-amber-400/80 group-hover:text-amber-300">
                  <span className="font-['Rajdhani',sans-serif] tracking-wider uppercase font-semibold text-[11px]">
                    Challenge Brief
                  </span>
                  <span className="text-amber-400 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
