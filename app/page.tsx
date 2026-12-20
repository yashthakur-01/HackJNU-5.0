import "./sections.css";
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

export default function Home() {
  return (
    <Experience>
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
