import "./sections.css";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ThemesSection from "@/components/ThemesSection";
import TimelineSection from "@/components/TimelineSection";
import PrizesSection from "@/components/PrizesSection";
import RulesSection from "@/components/RulesSection";
import OrganizersSection from "@/components/OrganizersSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import ScrollScenes from "@/components/ScrollScenes";
import SiteEntrance from "@/components/SiteEntrance";
import SectionSandstormEngine from "@/components/SectionSandstormEngine";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <SiteEntrance>
        <SectionSandstormEngine />
        <Navbar />
        <ScrollScenes scenes={{
          hero: <HeroSection />,
          about: <AboutSection />,
          themes: <ThemesSection />,
          timeline: <TimelineSection />,
          prizes: <PrizesSection />,
          rules: <RulesSection />,
          organizers: <OrganizersSection />,
          faq: <><FaqSection /><Footer /></>,
        }} />
      </SiteEntrance>
    </SmoothScrollProvider>
  );
}
