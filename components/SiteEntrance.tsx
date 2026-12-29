"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import "./SiteEntrance.css";
import TunnelFlight from "./TunnelFlight";

// Only the desktop enhancements need client-only rendering. The loader itself
// must be in the initial HTML, before the browser can paint the home page.
const WormDive = dynamic(() => import("./WormDive"), { ssr: false });
const ThreeDuneBackground = dynamic(() => import("./ThreeDuneBackground"), { ssr: false });
const SmoothScrollProvider = dynamic(() => import("./SmoothScrollProvider"), { ssr: false });
const MobileSand = dynamic(() => import("./MobileSand"), { ssr: false });
const SectionSandstormEngine = dynamic(() => import("./SectionSandstormEngine"), { ssr: false });

type Props = { main: RefObject<HTMLElement | null>; animated: boolean; context: WebGL2RenderingContext | null; desktopMedia: string;
  fallback: () => void; run: number; onReveal: (ready: boolean) => void;
};

export default function SiteEntrance({ main, animated, context, desktopMedia, fallback, run, onReveal }: Props) {
  const source = useRef<HTMLImageElement>(null);
  const [textures, setTextures] = useState(0);
  const [assets, setAssets] = useState(0);
  const [phase, setPhase] = useState<"loading" | "zoom" | "done">("loading");
  const [lastRun, setLastRun] = useState(run);
  if (run !== lastRun) {
    setLastRun(run);
    setPhase("zoom");
  }
  const active = phase !== "done";
  const progress = Math.floor(context ? 70 * textures + 30 * assets : 100 * assets);
  const [meter, setMeter] = useState(0);

  useEffect(() => {
    if (phase !== "loading" || meter >= progress) return;
    const timer = window.setTimeout(() => setMeter(Math.min(progress, meter + 3)), 24);
    return () => window.clearTimeout(timer);
  }, [meter, phase, progress]);

  useEffect(() => {
    if (!active || !main.current) return;
    const page = main.current;
    page.setAttribute("inert", "");
    let cancelled = false;
    // Limit mobile startup to the intro, the first background and the title.
    // Decoding every image here would also fetch the offscreen scenes.
    const images = document.querySelectorAll<HTMLImageElement>(
      context ? ".site-intro img" : ".site-intro img, .wind-scene[data-scene=hero] picture img"
    );
    const pending = [
      document.fonts.load('1em "Dune Rise"'),
      ...Array.from(images, image => image.decode()),
    ];
    let settled = 0;
    const advance = () => {
      if (!cancelled) setAssets(++settled / pending.length);
    };
    pending.forEach(asset => asset.then(advance, advance));
    return () => {
      cancelled = true;
      page.removeAttribute("inert");
    };
  }, [active, context, main]);

  // The title materializes as the camera clears the jaws, not behind the intro.
  useEffect(() => {
    if (phase === "done") onReveal(true);
    if (phase !== "zoom") return;
    const timer = window.setTimeout(() => onReveal(true), 1810);
    return () => window.clearTimeout(timer);
  }, [phase, onReveal]);

  // A driver may create a context but never produce its first frame.
  useEffect(() => {
    if (!context || textures) return;
    const timer = window.setTimeout(fallback, 5000);
    return () => window.clearTimeout(timer);
  }, [context, textures, fallback]);

  const complete = meter === 100;
  useEffect(() => {
    if (phase === "done") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setPhase("done");
    reduced.addEventListener("change", finish);
    const delay = phase === "zoom" ? 2650 : complete ? 200 : animated ? 6000 : 3000;
    const timer = window.setTimeout(
      reduced.matches || phase === "zoom" ? finish : () => setPhase("zoom"),
      reduced.matches ? 0 : delay,
    );
    return () => {
      window.clearTimeout(timer);
      reduced.removeEventListener("change", finish);
    };
  }, [phase, animated, complete]);

  return (
    <>
      {active && (
        <div className="site-intro" data-phase={phase} data-lenis-prevent="">
          <button type="button" className="skip-dive" onClick={() => setPhase("done")}>Skip intro</button>
          <div className="worm-dive" aria-hidden="true">
            {/* WebGL needs the actual pixel dimensions. A width-based srcset can
                report a density-adjusted naturalWidth smaller than the texture. */}
            <picture>
              <source media={desktopMedia} srcSet="/textures/intro-depth.webp" />
              <Image ref={source} src="/textures/intro-depth-small.webp" alt="" fill sizes="(max-width: 600px) 320px, 80vw" loading="eager" />
            </picture>
            {context ? <WormDive source={source} zoom={phase === "zoom"} onUnavailable={fallback} />
              : phase === "zoom" && <TunnelFlight source={source} />}
            <div className="worm-maw">
              <picture>
                <source media={desktopMedia} srcSet="/textures/intro-maw.webp" />
                <Image src="/textures/intro-maw-small.webp" alt="" fill sizes="(max-width: 600px) 384px, 100vw" loading="eager" fetchPriority="high" />
              </picture>
            </div>
            <div className="intro-flare" />
          </div>
          <div className="intro-title font-dune" aria-label="HackJNU 5.0">
            <div aria-hidden="true"><span>Hack</span><span>JNU</span></div>
            <span className="intro-edition" aria-hidden="true">5.0</span>
          </div>
          <div className="intro-meter" role="progressbar" aria-label="Loading HackJNU" aria-valuenow={meter}>
            <div className="intro-caption">
              <span>Loading</span>
              <span>{String(meter).padStart(3, "0")}%</span>
            </div>
            <div className="intro-track">
              <div style={{ width: meter + "%" }} />
            </div>
          </div>
        </div>
      )}
      {animated && (
        <SmoothScrollProvider>
          {context && <ThreeDuneBackground context={context} onProgress={setTextures} onUnavailable={fallback} />}
        </SmoothScrollProvider>
      )}
      {phase === "done" && (animated ? <SectionSandstormEngine /> : <MobileSand />)}
    </>
  );
}
