"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

// A desktop pane stays pinned for a full viewport. Skip that empty distance
// in one move, retaining real scroll travel for tall content and the map.
function pinnedDestination(direction: number) {
  const stops = Array.from(document.querySelectorAll<HTMLElement>(
    ".animated-scenes .scene-track, .animated-scenes .scene-marker"
  ));
  const tops = stops.map(stop => stop.getBoundingClientRect().top);
  let index = tops.length - 1;
  while (index >= 0 && tops[index] > 1) index--;
  if (index < 0) return;

  const stop = stops[index];
  const track = stop.closest<HTMLElement>(".scene-track")!;
  const pane = track.querySelector<HTMLElement>(".scene-pane")!;
  const offset = -tops[index];
  const travel = track.id === "timeline" ? .88 * pane.offsetHeight
    : Math.max(0, pane.offsetHeight - innerHeight);

  if (direction > 0) {
    if (offset < travel - 1 || index === stops.length - 1) return;
    return scrollY + tops[index + 1];
  }
  if (travel > 0 && offset > 1) return;
  if (offset > 1) return scrollY + tops[index];
  if (index > 0) return scrollY + tops[index - 1];
}

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    let lastDirection = 0;
    let lastWheel = -Infinity;
    let lastJump = -Infinity;

    const step = (direction: number, event: WheelEvent | KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        document.querySelector(".site-intro, .staggered-menu-wrapper[data-open]") ||
        (event.target instanceof Element && event.target.closest("[data-lenis-prevent]"))) return false;

      const now = performance.now();
      if (event instanceof WheelEvent) {
        // A trackpad flick sends a stream of smaller wheel events. Consume
        // its trailing momentum, but let the user reverse immediately.
        const elapsed = now - lastJump;
        const tail = direction === lastDirection &&
          (elapsed < 550 || (elapsed < 1200 && now - lastWheel < 150));
        lastWheel = now;
        if (tail) {
          event.preventDefault();
          return true;
        }
        lastDirection = 0;
      }
      const target = pinnedDestination(direction);
      if (target === undefined) return false;
      event.preventDefault();
      lastDirection = direction;
      lastJump = now;
      // The scene already animates its own exit, sandstorm and entrance.
      lenis.scrollTo(Math.round(target), { immediate: true });
      return true;
    };

    const lenis: Lenis = new Lenis({
      autoRaf: true,
      respectReducedMotion: true,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      virtualScroll: ({ event, deltaX, deltaY }) => {
        if (!(event instanceof WheelEvent) || event.shiftKey || Math.abs(deltaY) <= Math.abs(deltaX)) return true;
        return !step(Math.sign(deltaY), event);
      },
    });

    function onKey(event: KeyboardEvent) {
      if (event.shiftKey || event.repeat ||
        (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"))) return;
      if (event.key === "ArrowDown" || event.key === "PageDown") step(1, event);
      if (event.key === "ArrowUp" || event.key === "PageUp") step(-1, event);
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis.destroy();
    };
  }, []);

  return <div className="w-full relative">{children}</div>;
}
