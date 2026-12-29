"use client";

import { useEffect, useRef } from "react";
import "./MobileSand.css";

// Build two seamless strips and one gust on resize. The compositor moves the
// strips during scroll, so grain count doesn't multiply canvas work per frame.
function paint(canvas: HTMLCanvasElement, width: number, height: number, layer: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const gust = layer === 2;
  const scale = Math.min(1, Math.sqrt(280000 / (width * height)));
  const tile = Math.ceil(width * scale);
  canvas.width = tile * 2;
  canvas.height = Math.ceil(height * scale);
  const h = canvas.height;
  const count = Math.min(180, Math.ceil(width * height / 4500));
  if (gust) {
    const haze = ctx.createLinearGradient(0, 0, 0, h);
    haze.addColorStop(0, "#d9770606");
    haze.addColorStop(.5, "#ffad3726");
    haze.addColorStop(1, "#b4530909");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, canvas.width, h);
  }
  for (let i = 0; i < count; i++) {
    const x = Math.random() * tile, y = Math.random() * h;
    const r = (.7 + Math.random() * 1.3 + layer * .45) * scale;
    const length = gust ? r * (3 + Math.random() * 9) : r * 1.3;
    const spark = gust && i % 5 === 0;
    ctx.fillStyle = spark ? "#fff2cb" : i % 3 ? "#ffbf62" : "#ff853b";
    ctx.globalAlpha = (gust ? .16 : .06) + Math.random() * (gust ? .44 : .18);
    // Duplicate each edge-crossing grain as well as the central tile.
    for (let j = x - tile; j < canvas.width + length; j += tile) {
      if (j < -length) continue;
      ctx.beginPath();
      ctx.ellipse(j, y, length, r * .65, .18, 0, 2 * Math.PI);
      ctx.fill();
      if (spark) {
        const glow = ctx.createRadialGradient(j, y, 0, j, y, r * 4);
        glow.addColorStop(0, "#fff6c9");
        glow.addColorStop(.32, "#ffad41aa");
        glow.addColorStop(1, "#ff830000");
        ctx.fillStyle = glow;
        ctx.fillRect(j - r*4, y - r*4, r*8, r*8);
        ctx.fillStyle = "#fff2cb";
      }
    }
  }
}

export default function MobileSand() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const strips = host.querySelectorAll("canvas");
    const tap = host.querySelector("i")!;
    let gust: Animation | undefined;
    let ripple: Animation | undefined;
    const light = navigator.hardwareConcurrency <= 4;
    host.classList.toggle("light-sand", light);
    let size = "";
    let timer = 0;
    const refresh = () => {
      const paused = motion.matches || document.hidden;
      host.hidden = paused;
      if (paused) {
        gust?.cancel();
        ripple?.cancel();
        return;
      }
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height || size === width + "x" + height) return;
      size = width + "x" + height;
      strips.forEach((strip, i) => {
        if (light && i === 1) return;
        paint(strip, light ? width * .65 : width, light ? height * .65 : height, i);
      });
    };
    const resize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(refresh, 180);
    };
    const burst = () => {
      if (host.hidden || !strips[2].animate || gust?.playState === "running") return;
      gust = strips[2].animate([
        { transform: "translate3d(-50%,0,0)", opacity: 0 },
        { opacity: .95, offset: .24 },
        { transform: "translate3d(0,0,0)", opacity: 0 },
      ], { duration: 760, easing: "ease-out" });
    };
    const stir = (e: PointerEvent) => {
      if (host.hidden || !e.isPrimary || !tap.animate) return;
      ripple?.cancel();
      tap.style.translate = e.clientX + "px " + e.clientY + "px";
      ripple = tap.animate([
        { transform: "scale(.1)", opacity: 1 },
        { transform: "translate(54px,-28px) rotate(36deg) scale(1.5)", opacity: 0 },
      ], { duration: 650, easing: "ease-out" });
    };
    refresh();
    window.addEventListener("hackjnu:scene", burst);
    window.addEventListener("pointerdown", stir, { passive: true });
    window.addEventListener("resize", resize);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      gust?.cancel();
      ripple?.cancel();
      window.removeEventListener("hackjnu:scene", burst);
      window.removeEventListener("pointerdown", stir);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <div ref={root} className="mobile-sand" aria-hidden="true">
      <canvas /><canvas /><canvas /><i />
    </div>
  );
}
