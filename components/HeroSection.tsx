import { CalendarDays, ChevronsDown, MapPin } from "lucide-react";
import { event, links } from "@/app/event";
import Countdown, { Apply } from "./Countdown";
import ContactLinks from "./ContactLinks";

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <picture className="landscape">
        <source media="(max-width: 740px) and (orientation:portrait)" srcSet="/desert-mobile.webp" />
        {/* Art-directed crop and priority are set on the native picture. */}
        <img src="/desert.webp" alt="" fetchPriority="high" width={1817} height={866} />
      </picture>
      <div className="dust" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              top: ((i * 53) % 94) + "%",
              animationDelay: -i * 0.85 + "s",
              animationDuration: 7 + (i % 8) + "s",
            }}
          />
        ))}
      </div>
      <div className="wrap composition">
        <div className="focus">
          <p className="eyebrow">JNU’s flagship hackathon</p>
          <h1>
            <span>HackJNU</span>{" "}
            <em>
              <i />
              5.0
              <i />
            </em>
          </h1>
          <div className="facts">
            <span>
              <CalendarDays />
              {event.dates}
            </span>
            <a href={links.directions} target="_blank" rel="noopener noreferrer">
              <MapPin />
              JNU, New Delhi
            </a>
          </div>
          <Apply />
        </div>
      </div>
      <div className="hero-base wrap">
        <ContactLinks compact />
        <a href="#about" className="scroll">
          Scroll to explore
          <ChevronsDown size={21} />
        </a>
        <Countdown />
      </div>
    </section>
  );
}
