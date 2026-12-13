"use client";

import WormDive from "./WormDive";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import ThreeDuneBackground from "./ThreeDuneBackground";
import "./SiteEntrance.css";

export default function SiteEntrance({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const [textures, setTextures] = useState(0);
  const [assets, setAssets] = useState(0);
  const [phase, setPhase] = useState<"loading" | "zoom" | "done">("loading");
  const active = phase !== "done";
  const progress = Math.floor(70 * textures + 30 * assets);
  const meter = useMotionValue(0);
  const amount = useTransform(meter, value => String(Math.floor(value)).padStart(3, "0") + "%");
  const width = useTransform(meter, value => value + "%");

  useEffect(() => {
    if (phase !== "loading") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let exit: number | undefined;
    const tween = animate(meter, progress, {
      duration: reduced ? 0 : (progress - meter.get()) * 0.012,
      ease: "easeOut",
      onComplete: () => {
        if (progress === 100) exit = window.setTimeout(() => setPhase("zoom"), reduced ? 0 : 250);
      },
    });
    return () => {
      tween.stop();
      window.clearTimeout(exit);
    };
  }, [meter, phase, progress]);

  useEffect(() => {
    if (!active || !main.current) return;
    const page = main.current;
    page.inert = true;
    let cancelled = false;

    // Include the selected splash source, prize images, stylesheets and fonts.
    let resolveLoad: () => void;
    const loaded = new Promise<void>((resolve) => {
      resolveLoad = resolve;
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolveLoad, { once: true });
    });
    const pending = [
      loaded,
      document.fonts.load('1em "Dune Rise"').then(() => document.fonts.ready),
      ...Array.from(document.images, (image) => image.decode()),
    ];
    let settled = 0;
    const advance = () => {
      if (!cancelled) setAssets(++settled / pending.length);
    };
    pending.forEach((asset) => asset.then(advance, advance));

    return () => {
      cancelled = true;
      page.inert = false;
      window.removeEventListener("load", resolveLoad);
    };
  }, [active]);

  useEffect(() => {
    if (phase === "done") return;
    // Cap the wait if an asset stalls. Keep the site inert through the exit.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => setPhase(phase === "loading" ? "zoom" : "done"),
      phase === "loading" ? 12000 : reduced ? 280 : 2650,
    );
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <>
      {active && (
        <div className="site-intro" data-phase={phase} data-lenis-prevent="">
          <WormDive zoom={phase === "zoom"} />
          <div className="intro-title font-dune" aria-label="HackJNU 5.0">
            <div aria-hidden="true"><span>Hack</span><span>JNU</span></div>
            <span className="intro-edition" aria-hidden="true">5.0</span>
          </div>
          <div className="intro-meter" role="progressbar" aria-label="Loading HackJNU" aria-valuenow={progress}>
            <div className="intro-caption">
              <span>Loading</span>
              <motion.span>{amount}</motion.span>
            </div>
            <div className="intro-track">
              <motion.div style={{ width }} />
            </div>
          </div>
        </div>
      )}
      <main ref={main} className="relative min-h-screen bg-[#050302] text-[#f7e9dc] overflow-x-clip">
        <ThreeDuneBackground onProgress={setTextures} />
        {children}
      </main>
    </>
  );
}
