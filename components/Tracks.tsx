"use client";

import { useEffect, useRef, useState } from "react";
import { links } from "@/app/event";

const tracks = [
  ["Governance & Policy", "How could a resident track a delayed application across public offices?"],
  ["Smart Campuses", "Can a campus save power by predicting which lecture halls will be empty?"],
  ["Climate Tech", "How could a neighbourhood detect a change in air or water quality sooner?"],
  [
    "Generative AI",
    "Could students search a collection of lecture notes and trace each answer to its source?",
  ],
  [
    "Cybersecurity",
    "How could students recognise a fake scholarship portal before sharing personal details?",
  ],
  ["Rural AI & IoT", "Can soil sensors guide irrigation when internet access is unreliable?"],
  [
    "Blockchain",
    "How could graduates prove the authenticity of a certificate without waiting for a response from campus?",
  ],
  ["Open Innovation", "What problem do you encounter every week that a working prototype could solve?"],
];

// A closed parametric surface in 3D. Cache its vertices and rotate them only
// while the selected track is visible. No GL context or model download.
function Artifact({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const tau = Math.PI * 2;
    const vertices = Array.from({ length: 48 }, (_, i) => {
      const a = (i * tau) / 48;
      return Array.from({ length: 24 }, (_, j) => {
        const b = (j * tau) / 24;
        const wave = Math.sin(((index % 4) + 2) * a + b);
        const radius = 78 + 38 * Math.cos(b) + 14 * wave;
        return [
          radius * Math.cos(a),
          radius * Math.sin(a),
          38 * Math.sin(b) + (index < 4 ? 23 : 40) * Math.sin(a * (2 + (index % 3))),
        ];
      });
    });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = -100,
      angle = 0.5,
      tilt = 1.05,
      visible = false;
    function draw(time: number) {
      if (!reduce.matches && visible) frame = requestAnimationFrame(draw);
      if (time - last < 40 && !reduce.matches) return;
      last = time;
      const cx = Math.cos(angle),
        sx = Math.sin(angle),
        cy = Math.cos(tilt),
        sy = Math.sin(tilt);
      angle += 0.009;
      const projected = vertices.map((ring) =>
        ring.map(([x, y, z]) => {
          const v = x * sx + y * cx;
          const depth = v * sy + z * cy;
          const k = 510 / (510 - depth);
          return [160 + k * (x * cx - y * sx), 160 + k * (v * cy - z * sy), depth];
        }),
      );
      ctx!.clearRect(0, 0, 320, 320);
      ctx!.lineWidth = 0.8;
      projected.forEach((ring, i) =>
        ring.forEach(([x, y, z], j) => {
          const p = ring[(j + 1) % ring.length],
            q = projected[(i + 1) % projected.length][j];
          ctx!.strokeStyle = "rgba(255,180,92," + (0.47 + 0.0031 * z) + ")";
          ctx!.beginPath();
          ctx!.moveTo(p[0], p[1]);
          ctx!.lineTo(x, y);
          ctx!.lineTo(q[0], q[1]);
          ctx!.stroke();
        }),
      );
    }
    ctx.scale(2, 2);
    function sync() {
      cancelAnimationFrame(frame);
      last = -100;
      if (visible && !document.hidden) draw(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    function point(e: PointerEvent) {
      if (reduce.matches) return;
      const rect = canvas.getBoundingClientRect();
      tilt = 0.3 + (1.5 * (e.clientY - rect.top)) / rect.height;
    }
    observer.observe(canvas);
    canvas.addEventListener("pointermove", point);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", point);
      ctx.resetTransform();
    };
  }, [index]);
  return <canvas ref={ref} aria-hidden="true" width="640" height="640" />;
}

export default function Tracks() {
  const [index, setIndex] = useState(0);
  return (
    <section className="wrap section" id="tracks">
      <p className="eyebrow">Explore ideas</p>
      <h2>Tracks</h2>
      <div className="tracks">
        <div className="choices" role="group" aria-label="Explore tracks">
          {tracks.map(([title], i) => (
            <button key={title} aria-pressed={index === i} onClick={() => setIndex(i)}>
              {title}
              <i />
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          <Artifact index={index} />
          <h3>{tracks[index][0]}</h3>
          <p>{tracks[index][1]}</p>
        </div>
      </div>
      <p className="fine">
        These are starting points for your pitch. Check <a href={links.devfolio}>Devfolio</a> for the
        final track briefs.
      </p>
    </section>
  );
}
