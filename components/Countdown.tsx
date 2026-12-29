"use client";

import { useEffect, useState } from "react";
import { event, links } from "@/app/event";

function useClock(deadline: number, interval: number) {
  const [now, setNow] = useState<number>();
  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const time = Date.now();
      setNow(time);
      if (time < deadline) {
        timer = window.setTimeout(update, Math.min(interval, deadline - time));
      }
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [deadline, interval]);
  return now;
}

export function Apply() {
  const now = useClock(Date.parse(event.deadline), 3_600_000);
  const closed = now !== undefined && now >= Date.parse(event.deadline);
  return (
    <a
      href={closed ? links.devfolio : links.registration}
      className="apply"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 4a2 2 0 0 1 2-2h7.8a8.5 8.5 0 0 1 0 17H3a2 2 0 0 1-2-2Z" />
        <path d="M3 20h8A10 10 0 0 0 20 6a9 9 0 0 1-6 16H5a2 2 0 0 1-2-2Z" />
      </svg>
      {closed ? "View on Devfolio" : "Apply on Devfolio"}
    </a>
  );
}

export default function Countdown() {
  const now = useClock(Date.parse(event.end), 1000);
  const start = Date.parse(event.start);
  if (now && now >= start)
    return (
      <div className="eyebrow">
        {now < Date.parse(event.end) ? "HackJNU is live" : "HackJNU has ended"}
      </div>
    );
  const sec = Math.ceil((start - (now ?? start)) / 1000);
  const values = [
    Math.floor(sec / 86400),
    Math.floor(sec / 3600) % 24,
    Math.floor(sec / 60) % 60,
    sec % 60,
  ];
  return (
    <div className="clock" role="timer" aria-label="Time until HackJNU begins">
      <span className="until">Starts in</span>
      {["Days", "Hrs", "Min", "Sec"].map((label, i) => (
        <span key={label}>
          <b>{now ? String(values[i]).padStart(2, "0") : "––"}</b>
          {label}
        </span>
      ))}
    </div>
  );
}
