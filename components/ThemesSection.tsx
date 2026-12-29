import { Landmark, School, Leaf, ShieldCheck, RadioTower, Boxes, Sparkles, Infinity } from "lucide-react";
import SectionHeading from "./SectionHeading";

const themes = [
  { icon: Landmark, title: "Governance & Policy", detail: "Make public services easier to access and track." },
  { icon: School, title: "Smart Campuses", detail: "Use AI to cut waste in campus infrastructure." },
  { icon: Leaf, title: "Climate Tech", detail: "Monitor air, water or changing ecosystems." },
  { icon: Sparkles, title: "Generative AI", detail: "Help people create, research or automate daily tasks." },
  { icon: ShieldCheck, title: "Cybersecurity", detail: "Protect sensitive data and national security systems." },
  { icon: RadioTower, title: "Rural AI & IoT", detail: "Connect farms and rural communities with smart devices." },
  { icon: Boxes, title: "Blockchain", detail: "Build transparent records people can verify." },
  { icon: Infinity, title: "Open Innovation", detail: "Choose a problem outside the other seven themes." },
];

export default function ThemesSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Themes" subtitle="Explore these ideas. Final track briefs will be announced on Devfolio." />
      <ul className="theme-grid">
        {themes.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="amber-panel">
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
