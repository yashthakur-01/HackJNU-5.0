"use client";

import { useEffect, useState } from "react";
import { event } from "@/app/event";

const checkIn = Date.parse(event.start);
const closing = Date.parse(event.end);

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time >= closing) window.clearInterval(interval);
    }
    const interval = window.setInterval(tick, 1000);
    tick();
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  if (now !== null && now >= checkIn) {
    return <div className="countdown">{now < closing ? "HackJNU is live" : "HackJNU 5.0 has ended"}</div>;
  }

  const seconds = Math.ceil((checkIn - (now ?? checkIn)) / 1000);
  const units = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Minutes", Math.floor(seconds / 60) % 60],
    ["Seconds", seconds % 60],
  ] as const;

  return (
    <div className="countdown" role="timer" aria-label="Time until check-in at 9 AM IST">
      <small className="check-in-label">Check-in · 29 Jan · 9 AM IST</small>
      {units.map(([label, value]) => (
        <span key={label}><strong>{now === null ? "––" : String(value).padStart(2, "0")}</strong>{label}</span>
      ))}
    </div>
  );
}
