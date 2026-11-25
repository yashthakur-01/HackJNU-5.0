"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sectionsMeta } from "./ParallaxBackgroundManager";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
  uniform vec2 uResolution;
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

export default function ThreeDuneBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const texturesRef = useRef<THREE.Texture[]>([]);
  const currentIdxRef = useRef(0);
  const nextIdxRef = useRef(0);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const progressAnimRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Setup Three.js WebGL Scene
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      powerPreference: "high-performance",
      antialias: false,
      alpha: false,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);

    // 2. Preload and configure all 8 textures
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];

    sectionsMeta.forEach((sec, idx) => {
      const tex = textureLoader.load(sec.bg, () => {
        renderer.render(scene, camera);
      });
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      loadedTextures[idx] = tex;
    });
    texturesRef.current = loadedTextures;

    // 3. Create full-screen quad shader material
    const uniforms = {
      uTextureCurrent: { value: loadedTextures[0] },
      uTextureNext: { value: loadedTextures[0] },
      uProgress: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uTime: { value: 0.0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Render loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    // 5. Handle Resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 6. Section transition with GSAP ScrollTrigger
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const viewportMid = scrollY + windowHeight * 0.45;

      let activeSection = 0;
      for (let i = sectionsMeta.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionsMeta[i].id);
        if (el && viewportMid >= el.offsetTop) {
          activeSection = i;
          break;
        }
      }

      if (activeSection !== currentIdxRef.current) {
        const prevIdx = currentIdxRef.current;
        currentIdxRef.current = activeSection;
        nextIdxRef.current = activeSection;

        // Kill any in-flight transition
        if (progressAnimRef.current) {
          progressAnimRef.current.kill();
        }

        // Set outgoing & incoming textures
        uniforms.uTextureCurrent.value = texturesRef.current[prevIdx] || texturesRef.current[0];
        uniforms.uTextureNext.value = texturesRef.current[activeSection] || texturesRef.current[0];
        uniforms.uProgress.value = 0.0;

        // Animate smooth Thanos sand dispersion morphing on GPU (60-120fps)
        progressAnimRef.current = gsap.to(uniforms.uProgress, {
          value: 1.0,
          duration: 1.95568, // Substantially longer 3.5s transition
          ease: "sine.inOut",
          onComplete: () => {
            // Once transition finishes, next becomes current
            uniforms.uTextureCurrent.value = texturesRef.current[activeSection];
            uniforms.uProgress.value = 0.0;
          },
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      if (progressAnimRef.current) progressAnimRef.current.kill();
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Deep Cinematic Amber Ambient Horizon Shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050302] via-transparent to-[#050302]/70 pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#050302]/15 to-[#050302]/70 pointer-events-none" />
    </div>
  );
}
