"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import WindLandscape from "./WindLandscape";
import { sectionsMeta } from "./sectionsMeta";
import { AnimatedScenes, Intro } from "./Experience";

export const SceneActive = createContext(true);

// The scene layers use the same threshold, including on a direct hash jump.
export function currentScene() {
  const line = document.querySelector("main.static-scenes") ? innerHeight * .52 : 1;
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

// Replay entrances when returning to a chapter. Never hide unread content.
function observeEntrances(root: HTMLElement) {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle("entered", entry.isIntersecting);
    }
  }, { rootMargin: "0px 0px -5%" });

  const targets = root.querySelectorAll(
    ".event-heading, .about-content, .sponsor-tiers > div, .theme-grid > li, .milestones > li, .prize-stage, .guidelines > div, .hosts > div, .faq-columns > *"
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
  const progressBar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [second, setSecond] = useState(false);

  useEffect(() => {
    const container = root.current!;
    const stop = animated ? undefined : observeEntrances(container);
    const tracks = container.querySelectorAll<HTMLElement>(".scene-track");
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;
    const sync = () => {
      frame = 0;
      const index = currentScene();
      if (index !== previous) {
        if (!animated && previous !== -1) window.dispatchEvent(new Event("hackjnu:scene"));
        previous = index;
        setActive(index);
      }
      if (animated) setSecond(showingSceneDetail(index));
      if (webgl || !motion.matches) return;
      const box = tracks[index].getBoundingClientRect();
      const distance = animated ? Math.min(1, Math.max(0, -box.top / innerHeight))
        : Math.max(-1, Math.min(1, (innerHeight - 2*box.top - box.height) / box.height));
      const stage = container.querySelector<HTMLElement>(`[data-index="${index}"]`);
      if (progressBar.current) {
        const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
        progressBar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
      stage?.style.setProperty("--travel", distance.toFixed(3));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(sync); };
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target instanceof HTMLElement && entry.target.classList.contains("scene-pane")) {
          entry.target.style.setProperty("--pane-height", entry.target.offsetHeight + "px");
        }
      }
      queue();
    });
    if (animated) {
      container.querySelectorAll(".scene-pane").forEach(pane => observer.observe(pane));
    }
    for (const track of tracks) observer.observe(track);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    sync();
    return () => {
      stop?.();
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [animated, webgl]);

  return (
    <div ref={root} className="scroll-scenes">
      {!animated && <div className="journey-progress" ref={progressBar} aria-hidden="true" />}
      {!webgl && <WindLandscape active={active} />}
      {sectionsMeta.map(({ id, next }, index) => (
        <div id={id} key={id} className={next ? "scene-track paired-scene" : "scene-track"}
          data-active={active === index} data-second={next && (active > index || (active === index && second))}>
          {animated && next && <div id={next} className="scene-marker" />}
          <div className="scene-pane">
            <SceneActive.Provider value={active === index || (!animated && id !== "timeline")}>
              {scenes[id]}
              {next && <div id={animated ? undefined : next} className="scene-detail">{scenes[next]}</div>}
            </SceneActive.Provider>
          </div>
        </div>
      ))}
    </div>
  );
}
