"use client";

import React, { useEffect, useRef, useState } from "react";
import { sectionsMeta } from "./ParallaxBackgroundManager";

interface DispersalBucket {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  speedMultiplier: number;
  angle: number;
  rotationSpeed: number;
  turbX: number;
  turbY: number;
}

const BUCKET_COUNT = 24; // 24 distinct disintegration layers for smooth Thanos sand disintegration

export default function ThanosDispersionBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const transitionCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Active section tracking
  const [activeIdx, setActiveIdx] = useState(0);
  const [targetIdx, setTargetIdx] = useState(0);

  // Transition animation state
  const isTransitioningRef = useRef(false);
  const transitionProgressRef = useRef(0);
  const outgoingBucketsRef = useRef<DispersalBucket[]>([]);
  const incomingImgRef = useRef<HTMLImageElement | null>(null);

  // Preloaded background images
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // 1. Preload all background images
  useEffect(() => {
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    sectionsMeta.forEach((sec, idx) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = sec.bg;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === sectionsMeta.length) {
          imagesRef.current = imgs;
          setImagesLoaded(true);
        }
      };
      imgs[idx] = img;
    });
  }, []);

  // 2. Track scroll to detect section changes
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const viewportMid = scrollY + windowHeight * 0.45;

      let currentIdx = 0;
      for (let i = sectionsMeta.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionsMeta[i].id);
        if (el && viewportMid >= el.offsetTop) {
          currentIdx = i;
          break;
        }
      }

      setTargetIdx(currentIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. Initiate Thanos Snap / Sand Dispersal when targetIdx changes
  useEffect(() => {
    if (!imagesLoaded) return;
    if (targetIdx === activeIdx) return;
    if (isTransitioningRef.current) return; // let current transition progress or complete

    const outgoingImg = imagesRef.current[activeIdx];
    const incomingImg = imagesRef.current[targetIdx];
    if (!outgoingImg || !incomingImg) {
      setActiveIdx(targetIdx);
      return;
    }

    // Build the 24 dispersal buckets for the outgoing image
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Offscreen render of outgoing image scaled to viewport
    const offscreen = document.createElement("canvas");
    offscreen.width = w;
    offscreen.height = h;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) {
      setActiveIdx(targetIdx);
      return;
    }

    // Draw image maintaining cover aspect ratio with vibrant Dune tone mapping
    const imgRatio = outgoingImg.naturalWidth / outgoingImg.naturalHeight || 16 / 9;
    const screenRatio = w / h;
    let dw = w, dh = h, dx = 0, dy = 0;
    if (screenRatio > imgRatio) {
      dh = w / imgRatio;
      dy = (h - dh) / 2;
    } else {
      dw = h * imgRatio;
      dx = (w - dw) / 2;
    }

    offCtx.drawImage(outgoingImg, dx, dy, dw, dh);
    const srcData = offCtx.getImageData(0, 0, w, h);
    const pixels = srcData.data;

    // Create 24 buckets
    const buckets: DispersalBucket[] = [];
    const bucketImgData: ImageData[] = [];

    for (let b = 0; b < BUCKET_COUNT; b++) {
      const bCanvas = document.createElement("canvas");
      bCanvas.width = w;
      bCanvas.height = h;
      const bCtx = bCanvas.getContext("2d");
      const bData = bCtx?.createImageData(w, h);

      // Weighted distribution characteristics:
      // Later buckets disintegrate faster with higher lift and wind curl (Thanos ash drift)
      const t = b / BUCKET_COUNT;
      const angle = (Math.random() - 0.5) * 0.25 - 0.08; // slightly upward & rightward wind
      const speedMultiplier = 1.0 + t * 2.8;
      const rotationSpeed = (Math.random() - 0.48) * 0.04;
      const turbX = (Math.random() - 0.3) * 60;
      const turbY = -20 - Math.random() * 80; // drift upward into desert breeze

      buckets.push({
        canvas: bCanvas,
        ctx: bCtx!,
        speedMultiplier,
        angle,
        rotationSpeed,
        turbX,
        turbY,
      });

      bucketImgData.push(bData!);
    }

    // Distribute pixels across buckets using weighted random distribution
    const totalPixels = w * h;
    // Step by 2 or 1 for high visual density
    const step = 1;
    for (let i = 0; i < totalPixels; i += step) {
      const pi = i * 4;
      if (pixels[pi + 3] === 0) continue;

      // Weighted distribution: biased towards bucket index based on position & noise
      // Dust starts breaking away from bottom-right / edges first
      const px = i % w;
      const py = Math.floor(i / w);
      const normalizedPos = (px / w) * 0.4 + (py / h) * 0.6;
      const rand = Math.random();

      // Bucket selection probability curve
      const bucketIdx = Math.min(
        BUCKET_COUNT - 1,
        Math.floor((normalizedPos * 0.4 + rand * 0.6) * BUCKET_COUNT)
      );

      const targetData = bucketImgData[bucketIdx].data;
      targetData[pi] = pixels[pi];
      targetData[pi + 1] = pixels[pi + 1];
      targetData[pi + 2] = pixels[pi + 2];
      targetData[pi + 3] = pixels[pi + 3];
    }

    // Put image data into each bucket canvas
    for (let b = 0; b < BUCKET_COUNT; b++) {
      buckets[b].ctx.putImageData(bucketImgData[b], 0, 0);
    }

    outgoingBucketsRef.current = buckets;
    incomingImgRef.current = incomingImg;
    transitionProgressRef.current = 0;
    isTransitioningRef.current = true;
  }, [targetIdx, activeIdx, imagesLoaded]);

  // 4. Render Loop for Thanos Snap / Sand Dispersal Morph
  useEffect(() => {
    let animId: number;
    const canvas = transitionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;

      if (isTransitioningRef.current) {
        // Increment progress smoothly (completes in ~60-70 frames, ~1 second)
        transitionProgressRef.current += 0.018;
        const p = transitionProgressRef.current;

        ctx.clearRect(0, 0, w, h);

        // 1. Draw Incoming Image underneath, blossoming into full opacity
        const incomingImg = incomingImgRef.current;
        if (incomingImg) {
          ctx.save();
          // Scale from 1.04 down to 1.0 (approaching horizon)
          const inScale = 1.04 - (1.04 - 1.0) * Math.min(1, p * 1.2);
          ctx.translate(w / 2, h / 2);
          ctx.scale(inScale, inScale);
          ctx.translate(-w / 2, -h / 2);

          ctx.globalAlpha = Math.min(1, Math.max(0, p * 1.3));

          // Draw cover
          const imgRatio = incomingImg.naturalWidth / incomingImg.naturalHeight || 16 / 9;
          const screenRatio = w / h;
          let dw = w, dh = h, dx = 0, dy = 0;
          if (screenRatio > imgRatio) {
            dh = w / imgRatio;
            dy = (h - dh) / 2;
          } else {
            dw = h * imgRatio;
            dx = (w - dw) / 2;
          }
          ctx.drawImage(incomingImg, dx, dy, dw, dh);
          ctx.restore();
        }

        // 2. Animate and Draw each Dispersal Bucket (Thanos Snap Sand Drift)
        const buckets = outgoingBucketsRef.current;
        for (let b = 0; b < buckets.length; b++) {
          const bucket = buckets[b];
          // Progressive delay per bucket
          const bucketDelay = b / BUCKET_COUNT;
          const bucketP = Math.max(0, Math.min(1, (p - bucketDelay * 0.35) / (1 - bucketDelay * 0.35)));

          if (bucketP <= 0) {
            // Draw unaffected
            ctx.globalAlpha = 1;
            ctx.drawImage(bucket.canvas, 0, 0);
          } else if (bucketP < 1) {
            ctx.save();
            // Translation: drift with desert wind (rightward and upward)
            const travelDist = bucketP * 240 * bucket.speedMultiplier;
            const tx = Math.cos(bucket.angle) * travelDist + bucket.turbX * bucketP;
            const ty = Math.sin(bucket.angle) * travelDist + bucket.turbY * bucketP;

            // Rotation around screen center
            const rot = bucket.rotationSpeed * bucketP * Math.PI;

            ctx.translate(w / 2 + tx, h / 2 + ty);
            ctx.rotate(rot);
            // Slight stretch along wind direction
            ctx.scale(1.0 + bucketP * 0.05, 1.0 - bucketP * 0.04);
            ctx.translate(-w / 2, -h / 2);

            // Opacity decay
            ctx.globalAlpha = Math.max(0, 1 - Math.pow(bucketP, 1.4));

            ctx.drawImage(bucket.canvas, 0, 0);
            ctx.restore();
          }
        }

        // Glowing spice dust veil during disintegration peak
        if (p > 0.2 && p < 0.85) {
          const sparkAlpha = Math.sin((p - 0.2) / 0.65 * Math.PI) * 0.18;
          ctx.save();
          const haze = ctx.createLinearGradient(0, 0, w, h);
          haze.addColorStop(0, `rgba(255, 140, 0, ${sparkAlpha})`);
          haze.addColorStop(0.5, `rgba(245, 158, 11, ${sparkAlpha * 1.4})`);
          haze.addColorStop(1, `rgba(217, 119, 6, ${sparkAlpha * 0.6})`);
          ctx.fillStyle = haze;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }

        // Check completion
        if (p >= 1.0) {
          isTransitioningRef.current = false;
          setActiveIdx(targetIdx);
          outgoingBucketsRef.current = [];
          ctx.clearRect(0, 0, w, h);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [targetIdx]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* 1. Base Active Background Image with high vibrancy & cinematic Dune saturation */}
      {imagesLoaded && (
        <div
          className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out"
          style={{
            backgroundImage: `url(${sectionsMeta[activeIdx].bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.35) contrast(1.12) brightness(0.92)",
          }}
        />
      )}

      {/* 2. Thanos Snap Canvas Dispersal Morph Layer */}
      <canvas
        ref={transitionCanvasRef}
        className="absolute inset-0 w-full h-full"
        style={{
          filter: "saturate(1.4) contrast(1.15) brightness(0.95)",
        }}
      />

      {/* 3. Deep Cinematic Amber Tint & Horizon Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060403] via-transparent to-[#060403]/70 pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#060403]/20 to-[#060403]/75 pointer-events-none" />

      {/* 4. Horizon Heat Distortion & Vibrant Glow Shimmer */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[45vh] bg-gradient-to-b from-amber-500/12 via-orange-600/8 to-transparent rounded-full blur-3xl pointer-events-none mix-blend-screen" />
    </div>
  );
}
