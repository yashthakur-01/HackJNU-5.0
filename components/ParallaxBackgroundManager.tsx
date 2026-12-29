"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { sectionsMeta } from "./sectionsMeta";

export default function ParallaxBackgroundManager() {
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - windowHeight;
      setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0);

      // Determine active section based on mid-viewport position
      const viewportMid = scrollY + windowHeight * 0.45;
      for (let i = sectionsMeta.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionsMeta[i].id);
        if (el) {
          const top = el.offsetTop;
          if (viewportMid >= top) {
            setActiveSectionIdx(i);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {sectionsMeta.map((sec, idx) => {
        const isActive = idx === activeSectionIdx;
        const isPrev = idx === activeSectionIdx - 1;
        const isNext = idx === activeSectionIdx + 1;
        const shouldRender = isActive || isPrev || isNext;

        if (!shouldRender) return null;

        return (
          <motion.div
            key={sec.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive ? 1 : 1.05,
            }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 w-full h-full"
          >
            <Image fill unoptimized
              src={sec.bg}
              alt=""
              className="w-full h-full object-cover object-center filter brightness-85 contrast-105"
              style={{
                transform: `translateY(${(scrollProgress - idx / (sectionsMeta.length - 1)) * -40}px)`,
                transition: "transform 0.1s linear",
              }}
            />
          </motion.div>
        );
      })}

      {/* Cinematic Vignette Overlay & Ambient Dune Shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070504] via-transparent to-[#070504]/60" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#070504]/30 to-[#070504]/80" />
    </div>
  );
}
