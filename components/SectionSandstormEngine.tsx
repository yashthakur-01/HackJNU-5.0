"use client";

import React, { useEffect, useRef } from "react";
import { sectionsMeta } from "./sectionsMeta";
import { currentScene, showingSceneDetail } from "./ScrollScenes";

interface Grain {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  baseSpeedX: number;
  baseSpeedY: number;
  opacity: number;
  color: string;
  angle: number;
  depth: number; // 0 (far/small/slow) to 1 (near/big/fast)
}

export default function SectionSandstormEngine() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track active section and transition trigger
    let lastSectionIdx = 0;
    let lastDetail = false;
    let stormIntensity = 0; // 0 = idle/calm, 1 = peak sandstorm
    let targetStormIntensity = 0;

    // Brief eddies from a touch or a click. No gesture capture, no extra
    // animation loop and no layout reads during pointer movement.
    let touchX = 0, touchY = 0, touchStart = -Infinity;
    const stir = (event: PointerEvent) => {
      if (!event.isPrimary || motion.matches) return;
      touchX = event.clientX;
      touchY = event.clientY;
      touchStart = performance.now();
    };
    window.addEventListener("pointerdown", stir, { passive: true });

    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const now = performance.now();
      const dt = Math.max(1, now - lastScrollTime);
      const velocity = Math.abs(scrollY - lastScrollY) / dt;
      lastScrollY = scrollY;
      lastScrollTime = now;

      const currentIdx = currentScene();
      const detail = showingSceneDetail(currentIdx);

      // If user crossed from one section to another OR is scrolling rapidly through sections
      if (currentIdx !== lastSectionIdx || detail !== lastDetail) {
        lastDetail = detail;
        lastSectionIdx = currentIdx;
        // Trigger realistic sandstorm burst when entering new section
        targetStormIntensity = Math.min(1.0, targetStormIntensity + 0.85);
      } else if (velocity > 1.2 && !sectionsMeta[currentIdx].next) {
        // Boost intensity when scrolling with momentum
        targetStormIntensity = Math.min(1.0, targetStormIntensity + velocity * 0.12);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Multi-depth sand particles: micro dust, grains, and spice embers
    const PARTICLE_COUNT = window.innerWidth < 768 ? 160 : 340;
    const grains: Grain[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const depth = Math.random();
      const baseSpeedX = 1.0 + depth * 3.5; // near particles move faster
      const baseSpeedY = (Math.random() - 0.48) * (0.4 + depth * 0.8);
      const hue = Math.random() < .25 ? 20 : Math.random() < .6 ? 32 : 42;
      grains.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.8 + depth * 2.6,
        speedX: baseSpeedX,
        speedY: baseSpeedY,
        baseSpeedX,
        baseSpeedY,
        opacity: 0.2 + depth * 0.6,
        color: `hsl(${hue},88%,${60 + depth * 20}%)`,
        angle: Math.PI / 14 + (Math.random() - 0.5) * 0.08,
        depth,
      });
    }

    let lastFrame = performance.now();
    const render = () => {
      const now = performance.now();
      // Keep wind speed independent of display refresh. Idle embers need
      // fewer redraws than a burst, especially on battery-powered devices.
      if (now - lastFrame < (stormIntensity + targetStormIntensity > .05 ? 15 : 31)) {
        animId = requestAnimationFrame(render);
        return;
      }
      const frames = Math.min(12, (now - lastFrame) * 0.06);
      lastFrame = now;
      // Smooth interpolation for storm intensity
      stormIntensity += (targetStormIntensity - stormIntensity) * (1 - 0.92 ** frames);
      targetStormIntensity *= 0.94 ** frames; // Decay back to calm

      ctx.clearRect(0, 0, width, height);

      // 1. VOLUMETRIC SANDSTORM DUST VEIL (appears during section transition)
      if (stormIntensity > 0.03) {
        const hazeAlpha = Math.min(stormIntensity * 0.38, 0.42);

        // Sweeping horizontal sandstorm gradient
        const haze = ctx.createLinearGradient(0, 0, width, height * 0.6);
        haze.addColorStop(0, `rgba(217, 119, 6, ${hazeAlpha * 0.4})`);
        haze.addColorStop(0.4, `rgba(245, 158, 11, ${hazeAlpha * 0.7})`);
        haze.addColorStop(0.7, `rgba(180, 83, 9, ${hazeAlpha * 0.5})`);
        haze.addColorStop(1, `rgba(120, 53, 15, ${hazeAlpha * 0.2})`);

        ctx.fillStyle = haze;
        ctx.fillRect(0, 0, width, height);

        // Dynamic horizontal billow waves
        ctx.save();
        ctx.fillStyle = `rgba(245, 158, 11, ${hazeAlpha * 0.25})`;
        ctx.beginPath();
        const time = performance.now() * 0.002;
        ctx.moveTo(0, height * 0.4 + Math.sin(time) * 40);
        ctx.bezierCurveTo(
          width * 0.3,
          height * 0.3 + Math.cos(time) * 50,
          width * 0.7,
          height * 0.5 + Math.sin(time * 1.5) * 60,
          width,
          height * 0.4
        );
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 2. STRETCHED SAND GRAINS & SPICE EMBERS
      for (let i = 0; i < grains.length; i++) {
        const g = grains[i];

        // Storm velocity multiplies grain speed and elongation
        const stormSpeedMultiplier = 1.0 + stormIntensity * 12.0;
        const currentSpeedX = g.baseSpeedX * stormSpeedMultiplier;
        const currentSpeedY = g.baseSpeedY + stormIntensity * 2.0;

        g.x += currentSpeedX * frames;
        g.y += currentSpeedY * frames;

        // Wrap around viewport edges
        if (g.x > width + 60) {
          g.x = -40;
          g.y = Math.random() * height;
        }
        if (g.y > height + 30) {
          g.y = -20;
          g.x = Math.random() * width;
        }
        if (g.y < -20) {
          g.y = height + 20;
          g.x = Math.random() * width;
        }

        // Only draw visible particles: when storm is calm, show subtle ambient embers
        const visibility = stormIntensity > 0.05 ? 1 : 0.45;
        const streakLength = g.size * (1 + stormIntensity * 14 * g.depth);
        const alpha = Math.min(g.opacity * (0.3 + stormIntensity * 0.8), 0.95);

        ctx.fillStyle = g.color;
        ctx.globalAlpha = alpha * visibility;
        ctx.beginPath();
        ctx.ellipse(g.x, g.y, streakLength, g.size * .65, g.angle, 0, Math.PI * 2);
        ctx.fill();

        // Glowing Spice Sparks during high storm intensity
        if (stormIntensity > 0.25 && i % 5 === 0) {
          ctx.save();
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 12;
          ctx.shadowColor = `rgba(255, 170, 50, 0.9)`;
          ctx.fillStyle = `rgba(255, 240, 210, ${alpha * 1.3})`;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      const age = (now - touchStart) / 760;
      if (age < 1) {
        ctx.fillStyle = "#ffca74";
        const spread = 1 - (1 - age) ** 3;
        for (let j = 0; j < 36; j++) {
          const angle = j * 2.4 + age * .72;
          const depth = (j % 7 + 1) / 8;
          const radius = (18 + 64 * depth) * spread;
          const x = touchX + Math.cos(angle) * radius + age * 70;
          const y = touchY + Math.sin(angle) * radius * .62 - age * 32;
          ctx.globalAlpha = (1 - age) * (.45 + depth * .55);
          ctx.fillRect(x, y, 1 + depth * 2, 1 + depth);
        }
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    const sync = () => {
      cancelAnimationFrame(animId);
      if (motion.matches || document.hidden) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      lastFrame = performance.now();
      animId = requestAnimationFrame(render);
    };
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", stir);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full mix-blend-screen"
      style={{ willChange: "transform" }}
    />
  );
}
