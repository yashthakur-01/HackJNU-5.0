"use client";

import { motion } from "framer-motion";
import { Users2, ScrollText, CheckCircle } from "lucide-react";

const eligibilityRules = [
  "Team size: 2 to 4 members per team.",
  "Open to all undergraduate & postgraduate students with valid college ID.",
  "Cross-branch, cross-department, and cross-college teams are fully permitted.",
  "Participants must confirm their attendance upon shortlisting notification.",
];

const generalRules = [
  "Build an original solution during the 24-hour hackathon window.",
  "All code commits must happen during the hackathon period on approved repos.",
  "Use of open-source frameworks, public APIs, and LLMs is allowed with disclosure.",
  "Strict adherence to professional code of conduct and mutual respect.",
];

export default function RulesSection() {
  return (
    <section
      id="rules"
      className="relative min-h-screen w-full py-28 flex items-center justify-center z-10"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-2 font-['Rajdhani',sans-serif]"
          >
            <span>The Code of the Sietch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            RULES & ELIGIBILITY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#d4a373] tracking-[0.16em] uppercase font-['Rajdhani',sans-serif]"
          >
            Essential guidelines for participating warriors and creators.
          </motion.p>
        </div>

        {/* 2 Big Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Team & Eligibility */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="dune-panel rounded-2xl p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center">
                  <Users2 className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-dune text-base sm:text-lg font-bold tracking-[0.16em] text-[#f7e6d5] uppercase">
                    Team & Eligibility
                  </h3>
                  <span className="text-xs text-amber-400/80 font-['Rajdhani',sans-serif] tracking-wider uppercase">
                    Who may enter the arena
                  </span>
                </div>
              </div>

              <ul className="space-y-4">
                {eligibilityRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#dfc7b0] font-['Rajdhani',sans-serif] leading-relaxed">
                      {rule}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-amber-900/35 text-xs text-amber-500/80 uppercase tracking-widest font-['Rajdhani',sans-serif]">
              Verification via official ID required at registration.
            </div>
          </motion.div>

          {/* Card 2: General Rules */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="dune-panel rounded-2xl p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center">
                  <ScrollText className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-dune text-base sm:text-lg font-bold tracking-[0.16em] text-[#f7e6d5] uppercase">
                    General Rules
                  </h3>
                  <span className="text-xs text-amber-400/80 font-['Rajdhani',sans-serif] tracking-wider uppercase">
                    Standards of engagement
                  </span>
                </div>
              </div>

              <ul className="space-y-4">
                {generalRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#dfc7b0] font-['Rajdhani',sans-serif] leading-relaxed">
                      {rule}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-amber-900/35 text-xs text-amber-500/80 uppercase tracking-widest font-['Rajdhani',sans-serif]">
              Fair play, open-source spirit, and sportsmanship.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
