import { Cpu, Layers, Leaf, ShieldCheck, RadioTower, Boxes, Users, Infinity } from "lucide-react";
import SectionHeading from "./SectionHeading";

const themes = [
  { icon: Cpu, title: "AI & Machine Learning", detail: "Intelligent systems for real-world impact" },
  { icon: Layers, title: "FinTech", detail: "Innovations in finance, payments and inclusion" },
  { icon: Leaf, title: "Climate & Sustainability", detail: "Tech for a cleaner, greener planet" },
  { icon: ShieldCheck, title: "Cybersecurity", detail: "Secure systems for a safer digital world" },
  { icon: RadioTower, title: "IoT & Smart Systems", detail: "Connected devices for smarter living" },
  { icon: Boxes, title: "Blockchain & Web3", detail: "Decentralized and trustless solutions" },
  { icon: Users, title: "HealthTech", detail: "Technology for better and accessible healthcare" },
  { icon: Infinity, title: "Open Innovation", detail: "Ideas beyond boundaries (open track)" },
];

export default function ThemesSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Themes" subtitle="Explore diverse problem spaces and build impactful solutions." />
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
