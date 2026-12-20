import { ArrowUp, MessageCircle } from "lucide-react";
import { event } from "@/app/event";
import ContactLinks from "./ContactLinks";

const links = ["Home", "About", "Themes", "Timeline", "Rules", "Prizes", "Sponsors", "Organizers", "FAQ"];

export default function Footer() {
  return (
    <footer className="event-footer">
      <div className="footer-brand">
        <span className="jnu-emblem" aria-hidden="true" />
        <p><strong>HackJNU 5.0</strong>{event.dates}<br />by School of Engineering, JNU</p>
      </div>
      <nav aria-label="Footer">
        {links.map(label => (
          <a key={label} className={["Rules", "Sponsors", "Organizers"].includes(label) ? "compact-link" : undefined} href={label === "Home" ? "#hero" : "#" + label.toLowerCase()}>{label}</a>
        ))}
      </nav>
      <div className="footer-links">
        <a href="https://discord.gg/CfwddpnpG6" aria-label="Discord"><MessageCircle /></a>
        <ContactLinks compact />
        <a href="#hero" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
