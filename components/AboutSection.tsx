"use client";

import { motion } from "framer-motion";
import { Code2, Users, GraduationCap, Compass } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Student Innovation",
    desc: "Unleash revolutionary software and hardware ideas tackling modern societal and technical bottlenecks.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Form interdisciplinary alliances of 2-4 thinkers across universities and domains.",
  },
  {
    icon: GraduationCap,
    title: "Mentorship & Guidance",
    desc: "Direct guidance from seasoned industry engineers, JNU faculty, and visionary founders.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center py-24 z-10"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto">
          {/* Subhead Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-3 font-['Rajdhani',sans-serif]"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>The Odyssey Begins</span>
          </motion.div>

          {/* Section Title with Dune Rise Font */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            ABOUT <br className="sm:hidden" />
            <span className="text-amber-500">HACKJNU</span>
          </motion.h2>

          {/* About Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-base sm:text-lg md:text-xl text-[#dfc5af] leading-relaxed font-light font-['Rajdhani',sans-serif]"
          >
            <strong className="text-amber-400 font-semibold">HackJNU 5.0</strong> is the annual
            flagship hackathon organized by the{" "}
            <span className="text-white font-medium">School of Engineering, Jawaharlal Nehru University</span>.
            Bringing together curious minds, builders, and designers to ideate, innovate, and solve
            real-world problems through intense coding and collaborative synergy.
          </motion.p>
        </div>

        {/* 3 Pillars Grid with Microinteractions */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
                className="dune-panel rounded-2xl p-8 flex flex-col items-center text-center group cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-900/30 border border-amber-500/40 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-amber-400 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                  <Icon className="w-7 h-7 text-amber-400 group-hover:text-amber-300 transition-colors" />
                </div>
                <h3 className="font-dune text-base sm:text-lg font-bold tracking-[0.16em] text-[#f7e6d5] group-hover:text-amber-300 transition-colors uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#bda086] leading-relaxed font-['Rajdhani',sans-serif]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
