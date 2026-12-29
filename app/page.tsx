import Image from "next/image";
import { links, event } from "./event";
import { siteUrl } from "./site";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import { Apply } from "@/components/Countdown";
import Tracks from "@/components/Tracks";
import TimelineSection from "@/components/TimelineSection";
import FaqSection from "@/components/FaqSection";
import ContactLinks from "@/components/ContactLinks";
import { MapPin, Trophy } from "lucide-react";

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.name,
  description: event.description,
  url: siteUrl.href,
  image: new URL("/opengraph-image.jpg", siteUrl).href,
  startDate: event.start,
  endDate: event.end,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  location: {
    "@type": "Place",
    name: event.venue,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jawaharlal Nehru University, New Mehrauli Road",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110067",
      addressCountry: "IN",
    },
  },
  organizer: {
    "@type": "Organization",
    name: event.organizer,
    email: links.email,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#about">
        Skip to event details
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <section id="about" className="scene">
          <Image src="/citadel.webp" fill alt="" className="vista" />
          <div className="wrap section">
            <p className="eyebrow">About the hackathon</p>
            <h2>HackJNU 5.0</h2>
            <p>
              The School of Engineering at Jawaharlal Nehru University brings undergraduate teams from
              across India to New Delhi for the fifth edition of HackJNU.
            </p>
            <p>
              Pitch your idea online. If shortlisted, you’ll spend a night on campus building it with
              your team, getting advice from mentors and preparing a live demo for the judges.
            </p>
            <dl>
              {[
                ["30+", "Hours"],
                ["2–4", "Per team"],
                ["Free", "Entry"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="location">
              <MapPin size={19} />
              {event.venue}, New Delhi
            </a>
          </div>
        </section>
        <Tracks />
        <TimelineSection />
        <section id="prizes" className="section">
          <p className="eyebrow">Prize pool</p>
          <h2>₹50,000</h2>
          <ol className="podium wrap">
            {[
              ["Winner", "₹25,000"],
              ["First runner-up", "₹15,000"],
              ["Second runner-up", "₹10,000"],
            ].map(([rank, amount]) => (
              <li key={rank}>
                <Image src="/stone.webp" alt="" fill />
                <Trophy />
                <h3>{rank}</h3>
                <strong>{amount}</strong>
              </li>
            ))}
          </ol>
        </section>
        <FaqSection />
        <section id="community" className="scene">
          <Image src="/gate.webp" fill className="vista" alt="" />
          <div className="section wrap">
            <p className="eyebrow">Join the community</p>
            <h2>Stay connected</h2>
            <ContactLinks />
            <Apply />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div>
          <h3>{event.name}</h3>
          <p>{event.organizer}</p>
        </div>
        <div id="organizers">
          <h3>Organizers</h3>
          <p>Patron · Prof. Pawan Kumar Kulriya</p>
          <p>
            Faculty coordinators
            <br />
            Dr. Anupama Namburu &amp; Dr. Ankit Kumar Jaiswal
          </p>
        </div>
        <div id="sponsors">
          <h3>Contact &amp; sponsorship</h3>
          <a href={"mailto:" + links.email}>{links.email}</a>
          <a href="#hero">Back to top</a>
        </div>
      </footer>
    </>
  );
}
