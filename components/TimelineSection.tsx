"use client";

import { motion } from "framer-motion";
import { Lightbulb, CheckCircle2, Terminal, Trophy } from "lucide-react";

const milestones = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Idea Submission",
    desc: "Submit your team idea, abstract, and architecture online via the portal.",
    date: "TBA",
    badge: "Phase 1",
  },
  {
    step: "02",
    icon: CheckCircle2,
    title: "Shortlisting",
    desc: "Evaluation by panel judges, announcement of selected finalist teams.",
    date: "TBA",
    badge: "Phase 2",
  },
  {
    step: "03",
    icon: Terminal,
    title: "Hackathon (Day 1)",
    desc: "Opening ceremony, mentor check-ins, and 24 hours of non-stop hacking begins.",
    date: "TBA",
    badge: "Phase 3",
  },
  {
    step: "04",
    icon: Trophy,
    title: "Hackathon (Day 2)",
    desc: "Code freeze, live product pitching, judging evaluations, and grand awards.",
    date: "TBA",
    badge: "Grand Finale",
  },
];

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative min-h-screen w-full py-28 flex items-center justify-center z-10"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-2 font-['Rajdhani',sans-serif]"
          >
            <span>Roadmap to Victory</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            TIMELINE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#d4a373] tracking-[0.16em] uppercase font-['Rajdhani',sans-serif]"
          >
            Key stages of HackJNU 5.0. Detailed dates will be announced soon.
          </motion.p>
        </div>

        {/* Continuous Glowing Progress Track */}
        <div className="relative">
          <div className="hidden lg:block absolute top-[44px] left-[8%] right-[8%] h-[3px] bg-gradient-to-r from-amber-600/40 via-amber-400 to-amber-600/40 shadow-[0_0_18px_rgba(243,156,18,0.8)] z-0" />

          {/* 4 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {milestones.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.14 }}
                  className="dune-panel rounded-2xl p-6 flex flex-col items-center text-center relative group"
                >
                  {/* Glowing Node Circle */}
                  <div className="w-16 h-16 rounded-full bg-[#180e07] border-2 border-amber-500/60 flex items-center justify-center mb-6 group-hover:border-amber-400 group-hover:scale-110 transition-all duration-300 shadow-[0_0_25px_rgba(245,158,11,0.4)]">
                    <Icon className="w-7 h-7 text-amber-400 group-hover:text-amber-300 transition-colors" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-amber-500 font-bold">
                      {item.step}
                    </span>
                    <span className="text-amber-600/60">•</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4a373] font-['Rajdhani',sans-serif]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-dune text-sm sm:text-base font-bold tracking-[0.14em] text-[#f7e6d5] group-hover:text-amber-400 transition-colors uppercase">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#bca087] font-['Rajdhani',sans-serif] leading-relaxed flex-grow">
                    {item.desc}
                  </p>

                  <div className="mt-6 w-full pt-4 border-t border-amber-900/40">
                    <span className="inline-block px-5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] bg-amber-500/15 border border-amber-500/30 text-amber-300 font-['Rajdhani',sans-serif]">
                      {item.date}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
