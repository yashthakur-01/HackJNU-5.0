"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { AnimatedScenes, Intro } from "./Experience";
import { sectionsMeta } from "./sectionsMeta";

// Two full-viewport planes. Keep the outgoing frame opaque until the new
// image has decoded, including jumps over several sections from the menu.
export default function WindLandscape({ active }: { active: number }) {
  const desktop = useContext(AnimatedScenes);
  const { reveal } = useContext(Intro);
  const stage = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState({ front: 0, back: -1 });
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (!reveal) return;
    const timer = setTimeout(() => setWarm(true), 180);
    return () => clearTimeout(timer);
  }, [reveal]);

  useEffect(() => {
    const image = stage.current?.querySelector<HTMLImageElement>(`[data-index="${active}"] img`);
    if (!image || layers.front === active) return;
    let cancelled = false;
    const show = () => {
      if (!cancelled && image.naturalWidth) {
        setLayers(previous => ({ front: active, back: previous.front }));
      }
    };
    image.decode().then(show, show);
    return () => { cancelled = true; };
  }, [active, layers.front]);

  return (
    <div className="landscapes" data-blend={layers.back >= 0} aria-hidden="true" ref={stage}>
      {sectionsMeta.map(({id, bg}, i) => {
        const front = i === layers.front;
        const back = i === layers.back;
        if (!front && !back && i !== active && !(warm && Math.abs(i - active) === 1)) return null;
        return (
          <div key={id} data-scene={id} data-index={i}
            data-plane={front ? "front" : back ? "back" : "waiting"} className="wind-scene">
            <picture>
              <source media="(max-width: 920px)" srcSet={bg.replace(".webp", "-small.webp")} />
              <Image src={bg} alt="" fill loading="eager" fetchPriority={i === active ? "high" : "low"} />
            </picture>
            {!desktop && front && i === 0 && (
              <div className="mobile-traveler" aria-hidden="true">
                <Image
                  src="/textures/guide-walk.webp"
                  alt=""
                  width={192}
                  height={96}
                  loading="eager" fetchPriority="low"
                  onLoad={({ currentTarget }) => { currentTarget.dataset.ready = "true"; }}
                />
              </div>
            )}
            {front && <><div className="wind-guide" /><div className="wind-encounter" /></>}
          </div>
        );
      })}
    </div>
  );
}
