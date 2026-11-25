"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin, Mail, HelpCircle, Send } from "lucide-react";

const faqs = [
  {
    q: "Who can participate in HackJNU 5.0?",
    a: "HackJNU 5.0 is open to all undergraduate and postgraduate students from recognized universities and institutions with a valid student ID. Beginners and experienced builders are equally welcome!",
  },
  {
    q: "What is the team size requirement?",
    a: "Teams must consist of 2 to 4 members. You can register with a pre-formed squad or team up during the Discord/pre-event team formation channels.",
  },
  {
    q: "Is there a registration fee?",
    a: "No! HackJNU 5.0 is 100% free to attend. We provide meals, beverages, workspaces, high-speed Wi-Fi, and exclusive hacker kits for all shortlisted attendees.",
  },
  {
    q: "Will there be mentorship support?",
    a: "Yes! Veteran engineers, domain specialists, and academic faculty will be present on-site and virtually to help teams architect, debug, and polish their prototypes.",
  },
  {
    q: "What are the judging criteria?",
    a: "Submissions are evaluated on Innovation & Originality (30%), Technical Depth & Architecture (30%), Practical Viability & Impact (20%), and Presentation & Demo (20%).",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative min-h-screen w-full py-28 flex items-center justify-center z-10"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Accordion (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-bold mb-2 font-['Rajdhani',sans-serif]"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Answers for Wanderers</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="font-dune text-3xl sm:text-5xl font-bold tracking-[0.2em] text-[#fff4e8] text-glow-dune uppercase mb-8"
            >
              FAQS
            </motion.h2>

            <div className="space-y-4">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="dune-panel rounded-xl overflow-hidden border border-amber-500/25 transition-all duration-300"
                  >
                    <button
                      onClick={() => toggle(idx)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-amber-500/5 transition-colors"
                    >
                      <span className="font-['Rajdhani',sans-serif] text-base sm:text-lg font-bold tracking-wide text-[#faeade] pr-4">
                        {item.q}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="shrink-0 text-amber-400"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#c8ad96] font-['Rajdhani',sans-serif] leading-relaxed border-t border-amber-900/35">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Contact & Venue Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 dune-panel rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-bold block mb-2 font-['Rajdhani',sans-serif]">
                Coordinates & Inquiries
              </span>

              <h3 className="font-dune text-xl sm:text-2xl font-bold tracking-[0.16em] text-white uppercase mb-8">
                CONTACT & VENUE
              </h3>

              {/* Venue */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-mono font-bold block">
                      VENUE
                    </span>
                    <h4 className="font-dune text-sm sm:text-base font-bold text-white tracking-wider">
                      School of Engineering
                    </h4>
                    <p className="text-xs text-[#bda087] font-['Rajdhani',sans-serif] mt-0.5">
                      Jawaharlal Nehru University (JNU)
                      <br />
                      New Delhi - 110067, India
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-mono font-bold block">
                      COMMUNICATION
                    </span>
                    <a
                      href="mailto:hackjnu@jnu.ac.in"
                      className="font-mono text-sm sm:text-base font-bold text-amber-300 hover:text-amber-200 transition-colors"
                    >
                      hackjnu@jnu.ac.in
                    </a>
                    <p className="text-xs text-[#bda087] font-['Rajdhani',sans-serif] mt-0.5">
                      Official helpdesk & inquiries
                    </p>
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <div className="mt-8 pt-6 border-t border-amber-900/40">
                <a
                  href="mailto:hackjnu@jnu.ac.in"
                  className="w-full dune-btn-solid py-3 rounded-xl text-xs font-bold uppercase tracking-[0.18em] text-white flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(230,126,34,0.35)]"
                >
                  <Send className="w-4 h-4 text-amber-200" />
                  <span>Transmit Query</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
