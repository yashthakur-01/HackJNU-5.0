"use client";

import { motion } from "framer-motion";
import { Building2, Shield, Plus, Users } from "lucide-react";

const teamMembers = [
  { name: "Organizing Lead", role: "Core Lead", initials: "OL" },
  { name: "Technical Lead", role: "Dev & Ops", initials: "TL" },
  { name: "Outreach & PR", role: "Partnerships", initials: "PR" },
];

const partners = [
  { name: "Partner Alpha", slot: "01" },
  { name: "Partner Beta", slot: "02" },
  { name: "Partner Gamma", slot: "03" },
  { name: "Partner Delta", slot: "04" },
];

export default function OrganizersSection() {
  return (
    <section
      id="organizers"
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
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>The Guild & Patrons</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-dune text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.22em] text-[#fff4e8] text-glow-dune uppercase"
          >
            ORGANIZERS & PARTNERS
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#d4a373] tracking-[0.16em] uppercase font-['Rajdhani',sans-serif]"
          >
            Backed by premier academic institutions and forward-looking tech leaders.
          </motion.p>
        </div>

        {/* Top: School of Engineering Card + Organizing Team */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left: School of Engineering JNU Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 dune-panel rounded-2xl p-8 flex items-center gap-6 group"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/20 to-black/60 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:border-amber-400 transition-colors">
              <Building2 className="w-10 h-10 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 font-mono font-bold block mb-1">
                HOST INSTITUTION
              </span>
              <h3 className="font-dune text-lg sm:text-xl font-bold tracking-[0.14em] text-white">
                SCHOOL OF ENGINEERING
              </h3>
              <p className="text-sm text-[#cbb099] font-['Rajdhani',sans-serif] tracking-wider mt-1">
                Jawaharlal Nehru University, New Delhi
              </p>
            </div>
          </motion.div>

          {/* Right: Organizing Team Avatars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 dune-panel rounded-2xl p-8 flex flex-col justify-center"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-dune text-xs uppercase tracking-[0.18em] text-amber-400 font-bold">
                ORGANIZING TEAM
              </span>
              <Users className="w-4 h-4 text-amber-500/80" />
            </div>

            <div className="flex items-center justify-around gap-4 pt-2">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-[#1c120b] border border-amber-500/40 flex items-center justify-center group-hover:border-amber-400 group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(230,126,34,0.2)]">
                    <span className="font-dune text-xs font-bold text-amber-400">
                      {member.initials}
                    </span>
                  </div>
                  <span className="mt-2 text-xs font-semibold text-[#f5e6d3] font-['Rajdhani',sans-serif] text-center">
                    {member.name}
                  </span>
                  <span className="text-[10px] text-amber-500/70 font-['Rajdhani',sans-serif]">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom: Partners */}
        <div>
          <div className="text-center mb-8">
            <span className="font-dune text-xs uppercase tracking-[0.22em] text-[#d4a373] font-bold">
              OUR PARTNERS & SPONSORS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {partners.map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="dune-panel rounded-xl h-28 flex flex-col items-center justify-center group cursor-pointer border border-dashed border-amber-500/35 hover:border-amber-400 transition-colors"
              >
                <Plus className="w-6 h-6 text-amber-500/50 group-hover:text-amber-400 group-hover:rotate-90 transition-all duration-300" />
                <span className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#8c6f56] group-hover:text-amber-300 font-['Rajdhani',sans-serif]">
                  Partner Slot {partner.slot}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
