"use client";

import { useEffect, useRef, type RefObject } from "react";

// CPU ray casting for the short dive on touch screens and non-WebGL devices.
// Cache ray/cylinder intersections. Only depth and roll change during flight.
function blend(a: number, b: number, weight: number) {
  // Interpolate two pairs of channels in parallel, with eight bits of
  // fractional precision. This works in either native byte order.
  const mask = 0x00ff00ff;
  const even = ((a & mask) * (256 - weight) + (b & mask) * weight) >>> 8;
  const odd = ((a >>> 8 & mask) * (256 - weight) + (b >>> 8 & mask) * weight) >>> 8;
  return (even & mask) | ((odd & mask) << 8);
}

export default function TunnelFlight({ source }: { source: RefObject<HTMLImageElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const image = source.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx || !image || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let frame = 0;
    const start = performance.now();

    image.decode().then(() => {
      if (disposed || performance.now() - start > 600) return;
      const texture = document.createElement("canvas");
      const size = texture.width = texture.height = Math.min(image.naturalWidth, 900);
      const sampler = texture.getContext("2d", { willReadFrequently: true });
      if (!sampler) return;
      sampler.drawImage(image, 0, 0, size, size);
      const texels = new Uint32Array(sampler.getImageData(0, 0, size, size).data.buffer);
      const scale = Math.min(1, Math.sqrt(220000 / (innerWidth * innerHeight)));
      const w = canvas.width = Math.round(innerWidth * scale);
      const h = canvas.height = Math.round(innerHeight * scale);
      const focal = h / (2 * Math.tan(75 * Math.PI / 360));
      const pixels = ctx.createImageData(w, h);
      const out = new Uint32Array(pixels.data.buffer);
      const depth = new Float32Array(w * h);
      const u = new Float32Array(w * h);
      const v = new Float32Array(w * h);
      for (let i = 0; i < out.length; i++) {
        const x = i % w - w / 2, y = Math.floor(i / w) - h / 2;
        const r = Math.max(.001, Math.sqrt(x*x + y*y));
        depth[i] = focal / r;
        u[i] = x / r * size * .485;
        v[i] = y / r * size * .485;
      }
      const dust = Array.from({ length: 230 }, () => {
        const a = Math.random() * 2 * Math.PI, r = .12 + Math.random() * .84;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: Math.random() * 12 };
      });
      let last = -Infinity;
      function draw(now: number) {
        if (disposed || !ctx || !canvas) return;
        const t = Math.min(1, Math.max(0, (now - start - 480) / 1850));
        if (t < 1) frame = requestAnimationFrame(draw);
        if (now - last < 31 || (last > 0 && t === 0)) return;
        last = now;
        const travel = 11.98 * t ** 1.85 - .15;
        const c = Math.cos(.27 * t*t), s = Math.sin(.27 * t*t);
        for (let i = 0; i < out.length; i++) {
          const z = depth[i] + travel;
          const square = z*z / 144;
          const fourth = square*square;
          const k = Math.max(0, 1 - fourth*fourth) / (1 + .5 * z);
          const x = size * .5 + k * (u[i]*c - v[i]*s);
          const y = size * .5 + k * (u[i]*s + v[i]*c);
          const offset = (y | 0) * size + (x | 0);
          // Only magnified texels need bilinear filtering near the exit.
          if (k > .26) {
            out[i] = texels[offset];
          } else {
            const fx = (x * 256) & 255, fy = (y * 256) & 255;
            const top = blend(texels[offset], texels[offset + 1], fx);
            const bottom = blend(texels[offset + size], texels[offset + size + 1], fx);
            out[i] = blend(top, bottom, fy);
          }
        }
        ctx.putImageData(pixels, 0, 0);
        ctx.fillStyle = "#ffe1a6cc";
        for (const p of dust) {
          if (p.z <= travel) continue;
          const d = focal / (p.z - travel);
          const radius = Math.min(3, Math.max(.6, .005 * d));
          ctx.fillRect(w/2 + p.x*d, h/2 + p.y*d, radius, radius);
        }
        canvas.dataset.ready = "true";
      }
      frame = requestAnimationFrame(draw);
    }).catch(() => { /* The CSS camera pass remains available. */ });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, [source]);
  return <canvas ref={ref} />;
}
