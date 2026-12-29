"use client";

import { getImageProps } from "next/image";
import SiteEntrance from "./SiteEntrance";
import { createContext, useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

export const AnimatedScenes = createContext(false);
export const Intro = createContext({ reveal: false, replay: () => {}, webgl: true });

// The organizer marks share one sprite. Preserve its proportions at lower cost.
const { props: sprite } = getImageProps({
  src: "/textures/theme-pannel/f545e911-042b-45a6-9b88-445a0ceeb1c1.webp",
  width: 540, height: 304, alt: "",
});
const compactStyle = { "--organizer-art": `url("${sprite.src}")` } as CSSProperties;

const desktop = "(min-width: 1101px) and (min-height: 621px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";

function subscribe(update: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function useDesktopEffects() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(desktop).matches, () => false);
}

export default function Experience({ children }: { children: ReactNode }) {
  const [failed, setFailed] = useState(false);
  const [run, setRun] = useState(0);
  const [reveal, setReveal] = useState(false);
  const animated = useDesktopEffects();
  const fallback = useCallback(() => setFailed(true), []);
  // Test the actual context before loading Three.js. Some browsers expose
  // WebGL2 interfaces even when policy or the graphics driver blocks them.
  const [context, setContext] = useState<WebGL2RenderingContext | null>(null);
  useEffect(() => {
    if (!animated || failed || context) return;
    const frame = requestAnimationFrame(() => {
      try {
        const gl = document.createElement("canvas").getContext("webgl2", {
          antialias: false, failIfMajorPerformanceCaveat: true,
        });
        if (gl && !gl.isContextLost()) setContext(gl);
        else fallback();
      } catch {
        fallback();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [animated, context, failed, fallback]);
  const renderer = animated && !failed ? context : null;
  const replay = () => {
    setReveal(false);
    setRun(value => value + 1);
  };
  const main = useRef<HTMLElement>(null);

  return (
    <AnimatedScenes.Provider value={animated}>
      <SiteEntrance main={main} animated={animated} context={renderer} desktopMedia={desktop}
        fallback={fallback} run={run} onReveal={setReveal} />
      <Intro.Provider value={{ reveal, replay, webgl: !!renderer }}>
      <main ref={main} data-renderer={renderer ? "webgl" : "canvas"} data-reveal={reveal} style={animated ? undefined : compactStyle} className={animated ? "animated-scenes" : "static-scenes"}>
        {children}
      </main>
      </Intro.Provider>
    </AnimatedScenes.Provider>
  );
}
