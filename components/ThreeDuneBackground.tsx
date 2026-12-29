"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createHeroTraveler } from "./heroTraveler";
import { createSceneGuide } from "./sceneGuide";
import { createDesertEncounters } from "./desertEncounters";
import { createFortressBanner, wallX } from "./fortressBanner";
import gsap from "gsap";
import { currentScene } from "./ScrollScenes";
import { sectionsMeta } from "./sectionsMeta";

// Cinematic GLSL Shader with GPU-accelerated Thanos Sandstorm Disintegration / Dispersion
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTextureCurrent;
  uniform sampler2D uTextureNext;
  uniform float uProgress;     // 0.0 to 1.0
  uniform float uCrop;
  uniform vec2 uWallOffset;
  uniform float uTime;
  varying vec2 vUv;

  // Pseudo-random hash
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // 2D Perlin-like noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractional Brownian Motion for volumetric dust clouds
  float fbm(vec2 p) {
    float total = 0.0;
    float amp = 0.5;
    for(int i = 0; i < 4; i++) {
      total += noise(p) * amp;
      p *= 2.0;
      amp *= 0.5;
    }
    return total;
  }

  void main() {
    vec2 uv = vUv;
    // Crop portrait views horizontally so planets stay round.
    uv.x = 0.5 + (uv.x - 0.5) * uCrop;

    // Outside the 1.1s dissolve the surfaces are identical. Avoid sampling
    // the second texture and evaluating both noise fields on every pixel.
    if (uProgress == 0.0) {
      uv.x += uWallOffset.x;
      vec3 base = texture2D(uTextureCurrent, clamp(uv, 0.0, 1.0)).rgb;
      gl_FragColor = vec4(pow(base, vec3(0.92)) * vec3(1.15, 1.05, 0.95), 1.0);
      return;
    }

    // Organic directional wind angle (rightward and slightly upward)
    vec2 windDir = normalize(vec2(1.0, -0.22));

    // Calculate Thanos sand erosion map
    // Noise + directional sweep from bottom-right towards top-left
    float dustNoise = fbm(uv * 18.0 + uTime * 0.15);
    float fineGrain = hash(uv * 140.0 + uTime * 0.5);

    // Erosion threshold: pixels with higher threshold dissolve first
    float directionalSweep = (uv.x * 0.4 + (1.0 - uv.y) * 0.6);
    float erosion = (directionalSweep * 0.5 + dustNoise * 0.35 + fineGrain * 0.15);

    // Dissolution offsets: as progress increases, outgoing pixels blow away into sand grains
    float p = clamp(uProgress, 0.0, 1.0);
    
    // Smooth particle wind displacement
    float windStrength = p * 0.38;
    vec2 dispersedUvCurrent = uv - windDir * (windStrength * (0.4 + dustNoise * 0.6));

    // Incoming background zoom & unveil
    vec2 scaleUvNext = (uv - 0.5) * (1.04 - p * 0.04) + 0.5;

    dispersedUvCurrent.x += uWallOffset.x;
    scaleUvNext.x += uWallOffset.y;

    // Sample both textures
    vec4 currentTex = texture2D(uTextureCurrent, clamp(dispersedUvCurrent, 0.0, 1.0));
    vec4 nextTex = texture2D(uTextureNext, clamp(scaleUvNext, 0.0, 1.0));

    // Vibrancy boost on GPU: saturation, warmth, and contrast
    // Color matrix boost
    vec3 currentBoost = pow(currentTex.rgb, vec3(0.92)) * vec3(1.15, 1.05, 0.95);
    vec3 nextBoost = pow(nextTex.rgb, vec3(0.92)) * vec3(1.15, 1.05, 0.95);

    // Smoothstep transition threshold for sand disintegration
    // Using a broader transition span so sand grains dissolve gradually across the whole duration
    float dissolveFactor = smoothstep(erosion - 0.4, erosion + 0.4, p);

    // Dune spice edge glow along the disintegrating sand edge
    float edgeGlow = smoothstep(0.0, 0.14, dissolveFactor) * (1.0 - smoothstep(0.14, 0.45, dissolveFactor));
    vec3 spiceGlowColor = vec3(1.0, 0.65, 0.18) * 1.8;

    // Blend: outgoing disintegrates, incoming reveals seamlessly without black flash
    vec3 color = mix(currentBoost, nextBoost, clamp(dissolveFactor, 0.0, 1.0));

    // Add glowing spice ember rim along dissolving edges
    color += spiceGlowColor * edgeGlow * p;

    // Subtle atmospheric desert mist overlay during peak dispersion
    float mist = sin(p * 3.14159) * 0.14 * fbm(uv * 8.0 + vec2(uTime * 0.4, 0.0));
    color += vec3(0.95, 0.55, 0.1) * mist;

    gl_FragColor = vec4(color, 1.0);
  }
`;

type BackgroundProps = {
  context: WebGL2RenderingContext;
  onProgress: (fraction: number) => void;
  onUnavailable: () => void;
};

export default function ThreeDuneBackground({ context, onProgress, onUnavailable }: BackgroundProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Setup Three.js WebGL Scene
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const canvas = context.canvas as HTMLCanvasElement;
    let renderer: THREE.WebGLRenderer;
    try {
      if (context.isContextLost()) return onUnavailable();
      renderer = new THREE.WebGLRenderer({ canvas, context });
      renderer.debug.onShaderError = onUnavailable;
    } catch {
      onUnavailable();
      return;
    }
    const pixelRatio = () => Math.min(devicePixelRatio, 1.5, Math.sqrt(3_200_000 / (innerWidth * innerHeight)));
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(innerWidth, innerHeight);
    canvas.addEventListener("webglcontextlost", onUnavailable);
    mount.appendChild(canvas);

    // Keep foreground artwork independent from the entry meter. Only the
    // current landscape must be ready. Cache adjacent destinations on demand.
    let disposed = false;
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];
    const fortressIndex = sectionsMeta.findIndex(section => section.id === "about");
    function load(index: number): THREE.Texture {
      if (loadedTextures[index]) return loadedTextures[index];
      const tex = textureLoader.load(sectionsMeta[index].bg, () => {
        if (disposed) return;
        if (index === currentScene()) {
          handleScroll();
        }
      }, undefined, () => {
        if (!disposed && index === currentScene()) onUnavailable();
        delete loadedTextures[index];
      });
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      loadedTextures[index] = tex;
      return tex;
    }
    const initial = load(currentScene());

    // 3. Create full-screen quad shader material
    const uniforms = {
      uTextureCurrent: { value: initial },
      uTextureNext: { value: initial },
      uProgress: { value: 0.0 },
      uCrop: { value: Math.min(1, innerWidth / (1.776 * innerHeight)) },
      uWallOffset: { value: new THREE.Vector2() },
      uTime: { value: 0.0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    const traveler = createHeroTraveler(textureLoader);
    traveler.resize(window.innerWidth, window.innerHeight);
    const guide = createSceneGuide(textureLoader);
    const encounters = createDesertEncounters(textureLoader);
    const banner = createFortressBanner(textureLoader);
    scene.add(mesh, traveler.group, guide.group, encounters.group, banner.group);

    // 4. Render loop
    let animId: number;
    let ready = false;
    const start = performance.now();

    const animate = () => {
      uniforms.uTime.value = (performance.now() - start) / 1000;
      const progress = uniforms.uProgress.value;
      // Exchange foreground figures while the sand is densest.
      const changing = uniforms.uTextureCurrent.value !== uniforms.uTextureNext.value;
      const leaving = changing && progress < .5;
      const index = leaving ? loadedTextures.indexOf(uniforms.uTextureCurrent.value) : currentIndex;
      const alpha = !changing ? 1 : leaving ? 1 - THREE.MathUtils.smoothstep(progress, 0, .32)
        : THREE.MathUtils.smoothstep(progress, .52, .96);
      const id = sectionsMeta[index].id;
      const crop = uniforms.uCrop.value;
      const fortress = loadedTextures[fortressIndex];
      const shift = (wallX - .5) * (1 - crop);
      uniforms.uWallOffset.value.set(
        uniforms.uTextureCurrent.value === fortress ? shift : 0,
        uniforms.uTextureNext.value === fortress ? shift : 0,
      );
      banner.update(uniforms.uTime.value, id === "about" ? alpha : 0, crop);
      traveler.update(uniforms.uTime.value, id === "hero" ? alpha : 0);
      guide.update(id, alpha, uniforms.uTime.value);
      encounters.update(id, alpha, uniforms.uTime.value);
      try {
        renderer.render(scene, camera);
        if (!ready) {
          ready = true;
          onProgress(1);
        }
      } catch {
        onUnavailable();
        return;
      }
      animId = requestAnimationFrame(animate);
    };

    // 5. Handle Resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(pixelRatio());
      renderer.setSize(w, h);
      traveler.resize(w, h);
      guide.resize();
      uniforms.uCrop.value = Math.min(1, w / (1.776 * h));
      handleScroll();
    };
    window.addEventListener("resize", handleResize);

    // Each renderer starts with the section in view, including direct anchor loads.
    let currentIndex = -1;
    let prefetch = 0;
    let transition: gsap.core.Tween | undefined;
    const handleScroll = () => {
      const activeSection = currentScene();
      if (currentIndex === activeSection) return;
      // A distant menu jump can outrun decoding. Keep the last scene alive
      // until the destination is ready, then play the full original effect.
      const texture = load(activeSection);
      if (!texture.image) return;
      clearTimeout(prefetch);
      prefetch = window.setTimeout(() => {
        if (activeSection + 1 < sectionsMeta.length) load(activeSection + 1);
        if (activeSection > 0) load(activeSection - 1);
      }, 180);
      transition?.kill();
      const previous = currentIndex;
      currentIndex = activeSection;
      uniforms.uProgress.value = 0;
      uniforms.uTextureNext.value = texture;
      if (previous < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        uniforms.uTextureCurrent.value = texture;
        if (previous < 0) animate();
        return;
      }

      uniforms.uTextureCurrent.value = loadedTextures[previous];
      transition = gsap.to(uniforms.uProgress, {
        value: 1,
        duration: 1.1,
        ease: "sine.inOut",
        onComplete: () => {
          uniforms.uTextureCurrent.value = texture;
          uniforms.uProgress.value = 0;
        },
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      transition?.kill();
      disposed = true;
      clearTimeout(prefetch);
      canvas.removeEventListener("webglcontextlost", onUnavailable);
      loadedTextures.forEach(texture => texture.dispose());
      traveler.dispose();
      guide.dispose();
      encounters.dispose();
      banner.dispose();
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [context, onProgress, onUnavailable]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Deep Cinematic Amber Ambient Horizon Shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050302]/35 via-transparent to-[#050302]/35 pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#050302]/25 pointer-events-none" />
    </div>
  );
}
