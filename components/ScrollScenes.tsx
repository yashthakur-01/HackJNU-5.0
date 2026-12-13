"use client";

import { createContext, useEffect, useRef, useState, type ReactNode } from "react";
import { sectionsMeta } from "./ParallaxBackgroundManager";

export const SceneActive = createContext(true);

// The scene layers use the same threshold, including on a direct hash jump.
export function currentScene() {
  const line = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? window.innerHeight * 0.45
    : 1;
  for (let i = sectionsMeta.length - 1; i > 0; i--) {
    const track = document.getElementById(sectionsMeta[i].id);
    if (track && track.getBoundingClientRect().top <= line) return i;
  }
  return 0;
}

export default function ScrollScenes({ scenes }: { scenes: Record<string, ReactNode> }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setActive(currentScene());
    const observer = new ResizeObserver(sync);
    const tracks = root.current!.children;
    for (const track of tracks) observer.observe(track);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    media.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      media.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={root} className="scroll-scenes">
      {sectionsMeta.map(({ id }, index) => (
        <div id={id} key={id} className="scene-track" data-active={active === index}>
          <div className="scene-pane">
            <SceneActive.Provider value={active === index}>
              {scenes[id]}
            </SceneActive.Provider>
          </div>
        </div>
      ))}
    </div>
  );
}
