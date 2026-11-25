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
import ThreeDuneBackground from "@/components/ThreeDuneBackground";
import SectionSandstormEngine from "@/components/SectionSandstormEngine";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative min-h-screen bg-[#050302] text-[#f7e9dc] overflow-x-hidden">
        {/* GPU WebGL / Three.js Thanos Sand Disintegration Background Morph */}
        <ThreeDuneBackground />

        {/* Dynamic Flying Sandstorm Grains & Embers Engine */}
        <SectionSandstormEngine />

        {/* Title Bar Navigation with Bright Glowing Active Underline */}
        <Navbar />

        {/* All 8 Panels matching theme-pannel designs */}
        <HeroSection />
        <AboutSection />
        <ThemesSection />
        <TimelineSection />
        <PrizesSection />
        <RulesSection />
        <OrganizersSection />
        <FaqSection />

        {/* Footer */}
        <Footer />
      </main>
    </SmoothScrollProvider>
  );
}
