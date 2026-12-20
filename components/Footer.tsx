import { ArrowUp, MessageCircle } from "lucide-react";
import ContactLinks from "./ContactLinks";

const links = ["Home", "About", "Themes", "Timeline", "Prizes", "FAQ"];

export default function Footer() {
  return (
    <footer className="event-footer">
      <div className="footer-brand">
        <span className="jnu-emblem" aria-hidden="true" />
        <p><strong>HackJNU 5.0</strong>29–30 January 2027<br />by School of Engineering, JNU</p>
      </div>
      <nav aria-label="Footer">
        {links.map(label => (
          <a key={label} href={label === "Home" ? "#hero" : "#" + label.toLowerCase()}>{label}</a>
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
