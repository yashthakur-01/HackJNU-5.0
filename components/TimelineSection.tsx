"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Lightbulb, SquareCheck, CodeXml, Trophy, CalendarDays, ArrowLeft } from "lucide-react";
import { AnimatedScenes } from "./Experience";
import DesertGuide from "./DesertGuide";
import { SceneActive } from "./ScrollScenes";
import SectionHeading from "./SectionHeading";
import "./TimelineSection.css";

const stages = [
  { icon: Lightbulb, title: "Registration", detail: "Register and submit your idea deck", date: "18 Jan" },
  { icon: SquareCheck, title: "Shortlist", detail: "Selected teams announced", date: "20 Jan" },
  { icon: CodeXml, title: "Day 1", detail: "Check in and start building", date: "29 Jan" },
  { icon: Trophy, title: "Day 2", detail: "Submit, demo and celebrate", date: "30 Jan" },
];

const schedule = [
  {
    day: "Day 1 · Friday, 29 January",
    sessions: [
      ["9:00 AM", "Check-in, opening ceremony and start of hacking"],
      ["1:00 PM", "Lunch"],
      ["4:00 PM", "High tea"],
      ["6:00 PM", "Shortlist for Day 2"],
    ],
  },
  {
    day: "Day 2 · Saturday, 30 January",
    sessions: [
      ["8:00 AM", "Breakfast"],
      ["1:00 PM", "Lunch"],
      ["3:00 PM", "Submissions close"],
      ["3:30 PM", "Project demos"],
      ["5:30 PM", "Awards"],
      ["6:00 PM", "Closing ceremony"],
    ],
  },
];

// Three equal arcs join the four card centers.
const trail = "M125 50 C200 0 300 0 375 50 S550 100 625 50 S800 0 875 50";

export default function TimelineSection() {
  const animated = useContext(AnimatedScenes);
  const active = useContext(SceneActive) && animated;
  const map = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [showSchedule, setShowSchedule] = useState(false);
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
      line.dataset.progress = String(fraction);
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
      const travel = pane.clientHeight;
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
      <SectionHeading
        title={showSchedule ? "Daily schedule" : "Timeline"}
        subtitle={showSchedule
          ? "JNU Convention Centre · January 2027 · All times in IST"
          : "Provisional schedule · January 2027 · All times in IST"}
      />
      <div className="timeline-views">
        <div className="route-map" ref={map} aria-hidden={showSchedule}>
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
            {stages.map(({ icon: Icon, title, detail, date }, index) => (
              <li key={title} data-reached={animated && index <= checkpoint} aria-current={animated && index === checkpoint ? "step" : undefined}>
                <div className="amber-panel">
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <span>{date}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="schedule-days" id="schedule" aria-hidden={!showSchedule}>
          {schedule.map(({ day, sessions }) => (
            <div key={day} className="amber-panel">
              <h3>{day}</h3>
              <dl>
                {sessions.map(([time, event]) => (
                  <div key={time}><dt>{time}</dt><dd>{event}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="scene-link dune-btn-outline"
        aria-controls="schedule"
        aria-expanded={showSchedule}
        onClick={() => setShowSchedule(value => !value)}
      >
        {showSchedule
          ? <><ArrowLeft aria-hidden="true" /> Back to timeline</>
          : <><CalendarDays aria-hidden="true" /> View daily schedule</>}
      </button>
    </section>
  );
}
