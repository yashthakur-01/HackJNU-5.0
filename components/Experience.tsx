"use client";

import { getImageProps } from "next/image";
import SiteEntrance from "./SiteEntrance";
import { createContext, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

export const AnimatedScenes = createContext(false);

// The organizer marks share one sprite. Preserve its proportions at lower cost.
const { props: sprite } = getImageProps({
  src: "/theme-pannel/f545e911-042b-45a6-9b88-445a0ceeb1c1.png",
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
  const animated = useDesktopEffects();
  const main = useRef<HTMLElement>(null);

  return (
    <AnimatedScenes.Provider value={animated}>
      <SiteEntrance main={main} animated={animated} desktopMedia={desktop} />
      <main ref={main} style={animated ? undefined : compactStyle} className={animated ? "animated-scenes" : "static-scenes"}>
        {children}
      </main>
    </AnimatedScenes.Provider>
  );
}
