"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface VaporTextProps {
  text: string;
  className?: string;
  color?: string;
  glowColor?: string;
  staggerDelay?: number;
}

export default function VaporText({
  text,
  className = "",
  glowColor = "rgba(245, 158, 11, 0.9)",
  staggerDelay = 0.045,
}: VaporTextProps) {
  const characters = Array.from(text);
  const [isVaporized, setIsVaporized] = useState(false);

  // Periodic breathing vapor effect (drifts into mist, recondenses)
  useEffect(() => {
    let restore: ReturnType<typeof setTimeout>;
    const cycle = setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      setIsVaporized(true);
      restore = setTimeout(() => {
        setIsVaporized(false);
      }, 1800);
    }, 6500);

    return () => { clearInterval(cycle); clearTimeout(restore); };
  }, []);

  return (
    <span
      className={`inline-flex flex-nowrap justify-center items-center relative cursor-pointer select-none ${className}`}
      onMouseEnter={() => setIsVaporized(true)}
      onMouseLeave={() => setIsVaporized(false)}
      onClick={() => setIsVaporized(!isVaporized)}
    >
      {characters.map((char, i) => {
        // Unique deterministic drift vectors per character
        const seed = (i * 9973 + 12345) % 100000;
        const driftX = (((seed % 100) / 100) - 0.5) * 60;
        const driftY = -35 - ((seed % 80) / 80) * 45; // always rises upward like warm desert vapor
        const rot = (((seed % 60) / 60) - 0.5) * 35;
        const charDelay = i * staggerDelay;

        return (
          <motion.span
            key={i}
            className="inline-block relative"
            initial={{
              opacity: 0,
              filter: "blur(20px)",
              y: -40,
              scale: 1.4,
            }}
            animate={
              isVaporized
                ? {
                    opacity: [1, 0.4, 0.15],
                    filter: ["blur(0px)", "blur(12px)", "blur(26px)"],
                    x: driftX,
                    y: driftY,
                    rotate: rot,
                    scale: 1.5,
                    textShadow: `0 0 35px ${glowColor}, 0 0 70px rgba(255,100,0,0.8)`,
                    transition: {
                      duration: 1.6,
                      delay: charDelay,
                      ease: [0.25, 0.1, 0.25, 1],
                    },
                  }
                : {
                    opacity: 1,
                    filter: "blur(0px)",
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1.0,
                    textShadow: `0 0 15px ${glowColor}, 0 0 30px rgba(230,126,34,0.6)`,
                    transition: {
                      duration: 1.1,
                      delay: charDelay,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }
            }
            style={{
              willChange: "transform, opacity, filter",
              display: "inline-block",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        );
      })}
    </span>
  );
}
