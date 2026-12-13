"use client";

import { useContext } from "react";
import Image from "next/image";
import { AnimatedScenes } from "./Experience";
import { SceneActive } from "./ScrollScenes";
import SectionHeading from "./SectionHeading";
import "./PrizesSection.css";

const prizes = [
  { rank: 1, suffix: "st", amount: "₹ TBA", delay: 0.44 },
  { rank: 2, suffix: "nd", amount: "₹ TBA", delay: 0.22 },
  { rank: 3, suffix: "rd", amount: "₹ TBA", delay: 0 },
];

function Laurels() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 120" className="prize-laurels">
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? "translate(200 0) scale(-1 1)" : undefined}>
          <path d="M56 117 Q-30 74 43 6" stroke="currentColor" fill="none" />
          {Array.from({ length: 10 }, (_, index) => {
            // Follow the quadratic branch from the stem to its tip.
            const t = index / 10;
            const x = 56 - 172 * t + 159 * t * t;
            const y = 117 - 86 * t - 25 * t * t;
            const angle = Math.atan2(318 * t - 172, 86 + 50 * t) * 180 / Math.PI;
            return (
              <g key={index} transform={`translate(${x} ${y}) rotate(${angle.toFixed(3)})`} fill="currentColor">
                <path d="M0 0 Q-9 -4 -8 -17 Q0 -12 0 0" />
                <path d="M1 -3 Q10 -8 9 -18 Q2 -14 1 -3" />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export default function PrizesSection() {
  const animated = useContext(AnimatedScenes);
  const visible = useContext(SceneActive);

  return (
    <section className="event-section">
      <SectionHeading title="Prizes" subtitle="Win exciting prizes, recognition and opportunities." />
      <div className="prize-scene" inert={!visible}>
        <div className="prize-mask">
          <ol className="prize-stage">
            {prizes.map(({ rank, suffix, amount, delay }) => (
              <li
                key={rank}
                className="prize-stone"
                style={{ transitionDelay: animated && visible ? `${delay + 0.85}s, 0s` : undefined }}
              >
                <Image src={`/prizes/stone-${rank}.png`} alt="" fill sizes="(max-width: 700px) 47vw, 40vw" />
                <div className="prize-crest">
                  <Laurels />
                  <span>{rank}<sup>{suffix}</sup></span>
                  <span className="prize-label">Prize</span>
                </div>
                {rank === 1 ? (
                  <button
                    type="button"
                    className="prize-amount"
                    aria-label={`First prize ${amount}. Celebrate with confetti`}
                    onClick={async () => {
                      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                      const { default: confetti } = await import("canvas-confetti");
                      confetti({
                        particleCount: animated ? 80 : 28, spread: 70, origin: { y: 0.6 },
                        colors: ["#f59e0b", "#d97706", "#b45309", "#ffffff"],
                      });
                    }}
                  >
                    {amount}
                  </button>
                ) : (
                  <span className="prize-amount">{amount}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
