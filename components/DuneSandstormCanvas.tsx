"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  baseSpeedX: number;
  baseSpeedY: number;
  opacity: number;
  baseOpacity: number;
  hue: number;
  tilt: number;
  tiltSpeed: number;
}

export default function DuneSandstormCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track scroll velocity dynamically
    let scrollVelocity = 0;
    let targetVelocity = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      lastTime = now;

      // Calculate instantaneous scroll speed
      const speed = Math.abs(deltaY) / dt;
      targetVelocity = Math.min(speed * 3.5, 14); // burst cap
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // 160 grains on mobile, 320 on desktop for rich cinematic density
    const particleCount = window.innerWidth < 768 ? 140 : 300;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const baseSpeedX = Math.random() * 2.2 + 1.2; // organic rightward desert wind
      const baseSpeedY = (Math.random() - 0.45) * 0.7; // slight downward drift
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.4 + 0.8,
        speedX: baseSpeedX,
        speedY: baseSpeedY,
        baseSpeedX,
        baseSpeedY,
        opacity: Math.random() * 0.6 + 0.2,
        baseOpacity: Math.random() * 0.4 + 0.15,
        hue: Math.floor(Math.random() * 25 + 22), // warm amber/gold hues (22-47)
        tilt: Math.random() * Math.PI,
        tiltSpeed: (Math.random() - 0.5) * 0.05,
      });
    }

    const render = () => {
      // Smooth easing decay of scroll velocity
      scrollVelocity += (targetVelocity - scrollVelocity) * 0.09;
      targetVelocity *= 0.93; // friction

      ctx.clearRect(0, 0, width, height);

      // 1. CINEMATIC SANDSTORM AMBIENT HAZE
      // When scrolling, a warm atmospheric dust billow rises
      const hazeAlpha = Math.min(0.04 + scrollVelocity * 0.035, 0.42);
      if (hazeAlpha > 0.02) {
        const haze = ctx.createLinearGradient(0, 0, width, height);
        haze.addColorStop(0, `rgba(211, 84, 0, ${hazeAlpha * 0.7})`);
        haze.addColorStop(0.5, `rgba(243, 156, 18, ${hazeAlpha * 0.9})`);
        haze.addColorStop(1, `rgba(186, 74, 0, ${hazeAlpha * 0.5})`);
        ctx.fillStyle = haze;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. DUST GRAINS & HORIZONTAL WIND STREAKS
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Velocity multipliers amplify grain speed during section scrolling
        const effectiveSpeedX = p.baseSpeedX + scrollVelocity * 5.2;
        const effectiveSpeedY = p.baseSpeedY + scrollVelocity * 1.2;

        p.x += effectiveSpeedX;
        p.y += effectiveSpeedY;
        p.tilt += p.tiltSpeed;

        // Wrap around boundaries
        if (p.x > width + 40) {
          p.x = -30;
          p.y = Math.random() * height;
        }
        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.y < -20) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }

        // Streak elongation scales with wind intensity
        const streakLength = p.size + scrollVelocity * 6.5;
        const currentAlpha = Math.min(
          p.baseOpacity + scrollVelocity * 0.08,
          0.85
        );

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 14); // 13-degree wind angle

        ctx.fillStyle = `hsla(${p.hue}, 85%, 62%, ${currentAlpha})`;

        // Render stretched sand grain
        ctx.beginPath();
        ctx.ellipse(0, 0, streakLength, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        // High velocity sparkles (Spice glowing embers)
        if (scrollVelocity > 1.8 && i % 4 === 0) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `hsla(${p.hue}, 100%, 70%, 0.8)`;
          ctx.fillStyle = `rgba(255, 230, 180, ${currentAlpha * 1.2})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-85 mix-blend-screen"
      style={{ willChange: "transform" }}
    />
  );
}
