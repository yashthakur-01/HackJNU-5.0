import { Handshake, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const partners = ["Devfolio", "Polygon", "Major League Hacking", "GitHub"];

export default function OrganizersSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Organizers & Partners" subtitle="Brought to you by the School of Engineering, JNU." />
      <div className="hosts">
        <div className="amber-panel">
          <h3><Users aria-hidden="true" />Organized by</h3>
          <div className="school">
            <span className="jnu-emblem" aria-hidden="true" />
            <strong>School of<br />Engineering</strong>
          </div>
          <p>Jawaharlal Nehru University</p>
        </div>
        <div className="amber-panel">
          <h3><Handshake aria-hidden="true" />Our Partners</h3>
          <ul>
            {partners.map(name => (
              <li key={name}>
                <span className="partner-mark" aria-hidden="true" />
                <strong>{name}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
