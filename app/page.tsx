import "./sections.css";
import { event } from "./event";
import { siteUrl } from "./site";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ThemesSection from "@/components/ThemesSection";
import TimelineSection from "@/components/TimelineSection";
import PrizesSection from "@/components/PrizesSection";
import RulesSection from "@/components/RulesSection";
import OrganizersSection, { SponsorsSection } from "@/components/OrganizersSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import ScrollScenes from "@/components/ScrollScenes";
import Experience from "@/components/Experience";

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
    email: "hackjnu@jnu.ac.in",
  },
};

export default function Home() {
  return (
    <Experience>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <ScrollScenes scenes={{
        hero: <HeroSection />,
        about: <AboutSection />,
        themes: <ThemesSection />,
        timeline: <TimelineSection />,
        rules: <RulesSection />,
        prizes: <PrizesSection />,
        sponsors: <SponsorsSection />,
        organizers: <OrganizersSection />,
        faq: <><FaqSection /><Footer /></>,
      }} />
    </Experience>
  );
}
