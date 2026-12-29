import { Users, University } from "lucide-react";
import SectionHeading from "./SectionHeading";

const team = [
  { role: "Patron", members: [["Prof. Pawan Kumar Kulriya"]] },
  { role: "Faculty coordinators", members: [
    ["Dr. Anupama Namburu", "anupamanamburu@jnu.ac.in"],
    ["Dr. Ankit Kumar Jaiswal", "ankitjaiswal@jnu.ac.in"],
  ] },
];

const sponsorTiers = [
  { name: "Gold", slots: 3 },
  { name: "Silver", slots: 2 },
  { name: "Bronze", slots: 1 },
];

export function SponsorsSection() {
  return (
    <section className="event-section sponsor-section">
      <SectionHeading title="Sponsors" subtitle="To be announced" />
      <div className="sponsor-tiers">
        {sponsorTiers.map(({ name, slots }) => (
          <div key={name}>
            <h3>{name} Sponsors</h3>
            <div className="sponsor-slots" aria-hidden="true">
              {Array.from({ length: slots }, (_, index) => <span key={index} />)}
            </div>
          </div>
        ))}
      </div>
      <a className="scene-link dune-btn-outline" href="#organizers">Meet the organizers</a>
    </section>
  );
}

export default function OrganizersSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Organizers" subtitle="School of Engineering, Jawaharlal Nehru University" />
      <div className="hosts">
        <div className="amber-panel">
          <h3><University aria-hidden="true" />Host</h3>
          <div className="school">
            <span className="jnu-emblem" aria-hidden="true" />
            <strong>School of<br />Engineering</strong>
          </div>
          <p>Jawaharlal Nehru University</p>
        </div>
        <div className="amber-panel">
          <h3><Users aria-hidden="true" />Organizing team</h3>
          <dl>
            {team.map(({ role, members }) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>
                  {members.map(([name, email]) => email
                    ? <a key={name} href={`mailto:${email}`}>{name}<span className="faculty-email">{email}</span></a>
                    : <span key={name}>{name}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
