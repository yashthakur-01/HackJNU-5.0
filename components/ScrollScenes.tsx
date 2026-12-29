"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { sectionsMeta } from "./sectionsMeta";
import { AnimatedScenes, Intro } from "./Experience";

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

// A content change can trigger the sandstorm without changing the WebGL texture.
export function showingSceneDetail(index: number) {
  const next = sectionsMeta[index].next;
  const marker = next && document.getElementById(next);
  return !!marker && marker.getBoundingClientRect().top <= 1;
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
  const { webgl } = useContext(Intro);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [second, setSecond] = useState(false);

  useEffect(() => {
    if (!animated) return observeEntrances(root.current!);
    const sync = () => {
      const index = currentScene();
      setActive(index);
      setSecond(showingSceneDetail(index));
    };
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
      {sectionsMeta.map(({ id, bg, next }, index) => (
        <div id={id} key={id} className={next ? "scene-track paired-scene" : "scene-track"}
          data-active={active === index} data-second={next && (active > index || (active === index && second))}>
          {animated && !webgl && Math.abs(index - active) <= 1 && (
            <div className="wind-scene" aria-hidden="true">
              <Image src={bg} alt="" fill loading="eager" fetchPriority={index === active ? "high" : "low"} />
              <div className="wind-guide" />
              <div className="wind-encounter" />
            </div>
          )}
          {!animated && (
            <picture>
              <source media="(max-width: 920px)" srcSet={bg.replace(".webp", "-small.webp")} />
              <Image
              className="scene-backdrop"
              src={bg}
              alt=""
              fill
              sizes="(max-width: 540px) 100vw, 540px"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              />
            </picture>
          )}
          {animated && next && <div id={next} className="scene-marker" />}
          <div className="scene-pane">
            <SceneActive.Provider value={!animated || active === index}>
              {scenes[id]}
              {next && <div id={animated ? undefined : next} className="scene-detail">{scenes[next]}</div>}
            </SceneActive.Provider>
          </div>
        </div>
      ))}
    </div>
  );
}
