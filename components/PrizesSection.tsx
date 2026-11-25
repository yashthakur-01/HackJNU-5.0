"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Medal, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

const prizes = [
  {
    rank: "2nd",
    title: "Runner Up",
    amount: "₹ TBA",
    prevAmount: "₹15,000 in 4.0",
    icon: Medal,
    borderGlow: "border-amber-500/35",
    height: "md:h-[390px]",
    textColor: "text-amber-300",
    order: "order-2 md:order-1",
  },
  {
    rank: "1st",
    title: "Grand Champion",
    amount: "₹ TBA",
    prevAmount: "₹25,000 in 4.0",
    icon: Trophy,
    borderGlow: "border-amber-400 shadow-[0_0_35px_rgba(243,156,18,0.4)]",
    height: "md:h-[440px]",
    textColor: "text-amber-400",
    order: "order-1 md:order-2",
    isFirst: true,
  },
  {
    rank: "3rd",
    title: "2nd Runner Up",
    amount: "₹ TBA",
    prevAmount: "₹10,000 in 4.0",
    icon: Award,
    borderGlow: "border-amber-600/35",
    height: "md:h-[360px]",
    textColor: "text-amber-300",
    order: "order-3 md:order-3",
  },
];

export default function PrizesSection() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f59e0b", "#d97706", "#b45309", "#ffffff"],
    });
  };

  return (
    <section
      id="prizes"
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
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Honors & Bounty</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            PRIZES
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#d4a373] tracking-[0.16em] uppercase font-['Rajdhani',sans-serif]"
          >
            Win exciting cash bounty, prestige, recognition, and sponsor tracks.
          </motion.p>
        </div>

        {/* 3 Podiums Layout */}
        <div className="flex flex-col md:flex-row items-end justify-center gap-6 lg:gap-8 max-w-4xl mx-auto">
          {prizes.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.rank}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.14 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                onClick={p.isFirst ? triggerConfetti : undefined}
                className={`w-full md:w-1/3 dune-panel rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between text-center relative ${p.height} ${p.borderGlow} ${p.order} group cursor-pointer`}
              >
                {/* Laurel & Rank */}
                <div className="flex flex-col items-center">
                  <div className="relative w-20 h-20 rounded-full border border-amber-500/40 flex items-center justify-center mb-4 group-hover:border-amber-400 transition-colors shadow-[0_0_20px_rgba(243,156,18,0.25)]">
                    <Icon className="w-10 h-10 text-amber-400 group-hover:scale-110 transition-transform" />
                  </div>

                  <span className={`font-dune text-3xl font-bold tracking-wider ${p.textColor} text-glow-spice`}>
                    {p.rank}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#d4a373] font-['Rajdhani',sans-serif] font-semibold mt-1">
                    {p.title}
                  </span>
                </div>

                {/* Amount Box */}
                <div className="w-full mt-6">
                  <div className="dune-panel py-3 px-4 rounded-xl border border-amber-500/35 group-hover:border-amber-400/80 transition-colors bg-[#180e07]/80">
                    <span className="font-dune text-xl sm:text-2xl font-bold tracking-wider text-white">
                      {p.amount}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-amber-500/70 font-['Rajdhani',sans-serif]">
                    Previous: {p.prevAmount}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-xs text-[#a88a70] uppercase tracking-[0.2em] font-['Rajdhani',sans-serif]">
            + Additional domain category prizes, sponsor bounties, and exclusive swag!
          </p>
        </div>
      </div>
    </section>
  );
}
