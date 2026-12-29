"use client";

import { lazy, Suspense, useContext } from "react";
import { event, links } from "@/app/event";
import Countdown from "./Countdown";
import Image from "next/image";
import { AnimatedScenes, Intro } from "./Experience";
import { RotateCcw, Calendar, MapPin, Clock, ArrowDown, ArrowUpRight } from "lucide-react";

const VaporText = lazy(() => import("./VaporText"));
const HeroVapor = lazy(() => import("./HeroVapor"));

export default function HeroSection() {
  const animated = useContext(AnimatedScenes);
  const { reveal, replay, webgl } = useContext(Intro);
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
    >
      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 text-center flex flex-col items-center">

        {/* Keep the text canvas at its measured scale. The scene pane handles the exit. */}
        <div className="my-2 flex flex-col items-center gap-4">
          <h1 className="font-dune hero-wordmark text-[#fff4e8]">
            {animated && reveal ? (
              <Suspense fallback="HACKJNU">
                {webgl ? <HeroVapor /> : <VaporText text="HACKJNU" />}
              </Suspense>
            ) : "HACKJNU"}
          </h1>
          <div className="hero-edition text-3xl sm:text-4xl md:text-5xl font-sans tracking-[0.35em] text-amber-400 font-bold drop-shadow-[0_0_10px_#ff8200]">
            {animated && reveal ? (
              <Suspense fallback="5.0">
                {webgl ? <HeroVapor edition /> : <VaporText text="5.0" />}
              </Suspense>
            ) : "5.0"}
          </div>
        </div>

        {/* Subtitle */}
        <p
          className="mt-6 text-sm sm:text-base md:text-lg text-[#d4a373] tracking-[0.26em] uppercase font-['Rajdhani',sans-serif] font-medium max-w-2xl"
        >
          JNU&apos;s Annual Flagship Hackathon
        </p>

        {/* Event Stats Badges */}
        <div
          className="hero-stats mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#e6cbb3]"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span className="tracking-wider uppercase font-semibold">{event.dates}</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <MapPin className="w-4 h-4 text-amber-400" />
            {animated ? (
              <span className="tracking-wider uppercase font-semibold">{event.venue}, New Delhi</span>
            ) : (
              <a href={links.directions} className="venue-link" target="_blank" rel="noopener noreferrer">
                {event.venue}, New Delhi
              </a>
            )}
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl dune-panel shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="tracking-wider uppercase font-semibold">30+ hours to build</span>
          </div>
        </div>

        <Countdown />
        <div
          className="hero-actions mt-5 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href={links.registration}
            target="_blank"
            rel="noopener noreferrer"
            className="dune-btn-solid px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.22em] text-white flex items-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(245,158,11,0.6)]"
          >
            <span>Apply on Devfolio</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <a
            href="#timeline"
            className="dune-btn-outline px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#d4a373] hover:text-amber-300"
          >
            View Timeline
          </a>
        </div>
      </div>

      {!animated && (
        <div className="mobile-traveler" aria-hidden="true">
          <Image
            src="/textures/guide-walk.webp"
            alt=""
            width={192}
            height={96}
            fetchPriority="low"
            onLoad={({ currentTarget }) => { currentTarget.dataset.ready = "true"; }}
          />
        </div>
      )}

      <button type="button" className="replay-intro" onClick={replay}>
        <RotateCcw size={15} aria-hidden="true" /> Replay intro
      </button>

      {/* Down Scroll Indicator */}
      <a
        href="#about"
        className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-amber-400/80 hover:text-amber-400 transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-['Rajdhani',sans-serif]">
          Scroll To Awaken
        </span>
        <div>
          <ArrowDown className="w-4 h-4 text-amber-400" />
        </div>
      </a>
    </section>
  );
}
