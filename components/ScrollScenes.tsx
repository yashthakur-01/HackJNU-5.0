"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { sectionsMeta } from "./sectionsMeta";
import { AnimatedScenes } from "./Experience";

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

// Play each entrance once. Content stays readable without JS or motion support.
function observeEntrances(root: HTMLElement) {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -5%" });

  const targets = root.querySelectorAll(
    ".event-heading, .about-content, .theme-grid > li, .milestones > li, .prize-stage, .guidelines > div, .hosts > div, .faq-columns > *"
  );
  targets.forEach(target => observer.observe(target));
  return () => {
    observer.disconnect();
    targets.forEach(target => target.classList.remove("entered"));
  };
}

export default function ScrollScenes({ scenes }: { scenes: Record<string, ReactNode> }) {
  const animated = useContext(AnimatedScenes);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!animated) return observeEntrances(root.current!);
    const sync = () => setActive(currentScene());
    const observer = new ResizeObserver(sync);
    const tracks = root.current!.children;
    for (const track of tracks) observer.observe(track);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [animated]);

  return (
    <div ref={root} className="scroll-scenes">
      {sectionsMeta.map(({ id, bg }, index) => (
        <div id={id} key={id} className="scene-track" data-active={active === index}>
          {!animated && (
            <Image
              className="scene-backdrop"
              src={bg}
              alt=""
              fill
              sizes="(max-width: 540px) 100vw, 540px"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
            />
          )}
          <div className="scene-pane">
            <SceneActive.Provider value={!animated || active === index}>
              {scenes[id]}
            </SceneActive.Provider>
          </div>
        </div>
      ))}
    </div>
  );
}
