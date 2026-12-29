"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

// Map the concentric folds to a tapered tube. As the camera crosses each
// ring, its neighbors expand at different rates and pass out of view.
function tunnelGeometry() {
  const geometry = new THREE.PlaneGeometry(1, 1, 128, 160);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const angle = uv.getX(i) * 2 * Math.PI;
    const depth = uv.getY(i);
    const radius = (1 - depth ** 8) * (1 + .025 * Math.sin(45 * depth + 3 * angle));
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    position.setXYZ(i, x, y, -12 * depth);
    const scale = .485 / (1 + 6 * depth);
    uv.setXY(i, .5 + scale * x, .5 + scale * y);
  }
  return geometry;
}

export default function WormDive({ zoom, source, onUnavailable }: { zoom: boolean; onUnavailable: () => void; source: RefObject<HTMLImageElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const start = useRef<(() => void) | null>(null);

  useEffect(() => {
    const image = source.current;
    const target = canvas.current;
    if (!image || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // CSS keeps the same camera pass if a second WebGL context isn't available.
    let renderer: THREE.WebGLRenderer;
    try {
      const context = target.getContext("webgl2", { antialias: false });
      if (!context) return;
      renderer = new THREE.WebGLRenderer({ canvas: target, context, antialias: false });
    } catch {
      return;
    }
    target.addEventListener("webglcontextlost", onUnavailable);
    const camera = new THREE.PerspectiveCamera(75, 1, .025, 20);
    const scene = new THREE.Scene();
    const texture = new THREE.Texture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    const tube = new THREE.Mesh(tunnelGeometry(), new THREE.MeshBasicMaterial({
      map: texture, side: THREE.DoubleSide,
    }));
    scene.add(tube);
    const dust = new Float32Array(2100);
    for (let i = 0; i < dust.length; i += 3) {
      const angle = Math.random() * 2 * Math.PI;
      const radius = .14 + Math.random() * .83;
      dust[i] = Math.cos(angle) * radius;
      dust[i+1] = Math.sin(angle) * radius;
      dust[i+2] = -Math.random() * 12;
    }
    const particles = new THREE.Points(
      new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(dust, 3)),
      new THREE.PointsMaterial({ color: 0xffc36b, size: .006, transparent: true, opacity: .82, blending: THREE.AdditiveBlending })
    );
    scene.add(particles);

    const resize = () => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
    };
    resize();
    window.addEventListener("resize", resize);
    let frame = 0;
    let disposed = false;
    let started = 0;
    const draw = (now: number) => {
      if (disposed) return;
      const elapsed = started ? (now - started) / 1000 : 0;
      const t = THREE.MathUtils.clamp((elapsed - .48) / 1.85, 0, 1);
      camera.position.z = .15 - 11.98 * t ** 1.85;
      camera.rotation.z = .27 * t * t;
      particles.rotation.z = -.14 * t;
      renderer.render(scene, camera);
      if (started && t < 1) frame = requestAnimationFrame(draw);
    };
    start.current = () => {
      started = performance.now();
      frame = requestAnimationFrame(draw);
    };
    image.decode().then(() => {
      if (disposed) return;
      texture.needsUpdate = true;
      if (!started) draw(performance.now());
      target.dataset.ready = "true";
    }).catch(() => {});
    return () => {
      disposed = true;
      delete target.dataset.ready;
      start.current = null;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      texture.dispose();
      tube.geometry.dispose();
      tube.material.dispose();
      particles.geometry.dispose();
      particles.material.dispose();
      target.removeEventListener("webglcontextlost", onUnavailable);
      renderer.dispose();
    };
  }, [source, onUnavailable]);

  useEffect(() => {
    if (zoom) start.current?.();
  }, [zoom]);

  return <canvas ref={canvas} />;
}
