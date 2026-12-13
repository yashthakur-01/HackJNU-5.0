"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Lightbulb, SquareCheck, CodeXml, Trophy } from "lucide-react";
import { AnimatedScenes } from "./Experience";
import DesertGuide from "./DesertGuide";
import { SceneActive } from "./ScrollScenes";
import SectionHeading from "./SectionHeading";
import "./TimelineSection.css";

const stages = [
  { icon: Lightbulb, title: "Idea Submission", detail: "Submit your idea online" },
  { icon: SquareCheck, title: "Shortlisting", detail: "Evaluation & team confirmation" },
  { icon: CodeXml, title: "Hackathon (Day 1)", detail: "Kick-off & 24-hour build" },
  { icon: Trophy, title: "Hackathon (Day 2)", detail: "Final demos, judging & awards" },
];

// Three equal arcs join the four card centers.
const trail = "M125 50 C200 0 300 0 375 50 S550 100 625 50 S800 0 875 50";

export default function TimelineSection() {
  const animated = useContext(AnimatedScenes);
  const active = useContext(SceneActive) && animated;
  const map = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [checkpoint, setCheckpoint] = useState(0);

  useEffect(() => {
    const route = map.current;
    const line = path.current;
    const track = route?.closest<HTMLElement>(".scene-track");
    const pane = route?.closest<HTMLElement>(".scene-pane");
    if (!active || !route || !line || !track || !pane) return;

    const length = line.getTotalLength();
    const guide = route.querySelector<HTMLElement>(".desert-guide")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let stride = 0;
    let lastTime = 0;
    let current = 0;
    let target = 0;
    let stridesPerRoute = 0;

    const draw = (fraction: number) => {
      const point = line.getPointAtLength(length * fraction);
      route.style.setProperty("--along", point.x / 10 + "%");
      route.style.setProperty("--across", point.y + "%");
      line.style.strokeDashoffset = String(1 - fraction);
      setCheckpoint(Math.floor(fraction * (stages.length - 1) + 0.06));
    };

    const tick = (time: number) => {
      const elapsed = Math.min(0.1, (time - lastTime) / 1000);
      lastTime = time;
      const distance = target - current;
      if (reduced.matches || Math.abs(distance) < 0.001) {
        current = target;
        draw(current);
        route.dataset.walking = "false";
        frame = 0;
        return;
      }
      const step = distance * (1 - Math.exp(-elapsed * 13));
      current += step;
      // Tie footfalls to distance, limiting cadence during rapid scroll jumps.
      stride += Math.min(Math.abs(step) * stridesPerRoute, elapsed * 2);
      const pose = Math.floor(stride * 8) % 8;
      guide.style.setProperty("--direction", distance > 0 ? "1" : "-1");
      guide.style.setProperty("--step-x", (pose % 4) * 100 / 3 + "%");
      guide.style.setProperty("--step-y", pose < 4 ? "0%" : "100%");
      route.dataset.walking = "true";
      draw(current);
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      const bounds = track.getBoundingClientRect();
      const travel = bounds.height - pane.clientHeight;
      target = Math.min(1, Math.max(0, (-bounds.top / Math.max(1, travel) - 0.08) / 0.8));
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const measure = () => {
      stridesPerRoute = Math.max(route.clientWidth, route.clientHeight) * 0.8 / Math.max(1, guide.offsetHeight);
      update();
    };
    measure();
    current = target;
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
      route.dataset.walking = "false";
    };
  }, [active]);

  return (
    <section className="event-section">
      <SectionHeading title="Timeline" subtitle="Key stages of HackJNU 5.0. Detailed dates will be announced soon." />
      <div className="route-map" ref={map}>
        <div className="route-trail" aria-hidden="true">
          <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
            <g>
              <path d={trail} className="route-base" />
              <path d={trail} ref={path} className="route-progress" pathLength="1" />
            </g>
          </svg>
          {animated && <DesertGuide checkpoint={checkpoint} />}
        </div>
        <ol className="milestones">
          {stages.map(({ icon: Icon, title, detail }, index) => (
            <li key={title} data-reached={animated && index <= checkpoint} aria-current={animated && index === checkpoint ? "step" : undefined}>
              <div className="amber-panel">
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{detail}</p>
                <span>TBA</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
