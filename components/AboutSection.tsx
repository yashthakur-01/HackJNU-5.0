import { CodeXml, Users, GraduationCap, Rocket } from "lucide-react";

const pillars = [
  { icon: CodeXml, title: "Build", detail: "Solutions" },
  { icon: Users, title: "Collaborate", detail: "Across Domains" },
  { icon: GraduationCap, title: "Learn from", detail: "Mentors" },
  { icon: Rocket, title: "Turn Ideas", detail: "into Impact" },
];

export default function AboutSection() {
  return (
    <section className="event-section">
      <div className="about-content">
        <h2 className="font-dune">About<br />HackJNU</h2>
        <p>
          HackJNU is the annual flagship hackathon of the School of Engineering,
          Jawaharlal Nehru University, bringing together curious minds to build,
          innovate and solve real-world problems.
        </p>
        <ul>
          {pillars.map(({ icon: Icon, title, detail }) => (
            <li key={title}>
              <Icon aria-hidden="true" />
              {title}<br />{detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
