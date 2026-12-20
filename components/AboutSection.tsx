import { CodeXml, Users, GraduationCap, Rocket } from "lucide-react";

const pillars = [
  { icon: CodeXml, title: "Choose", detail: "a theme" },
  { icon: Users, title: "Form", detail: "a team" },
  { icon: GraduationCap, title: "Learn from", detail: "Mentors" },
  { icon: Rocket, title: "Demo", detail: "your project" },
];

export default function AboutSection() {
  return (
    <section className="event-section">
      <div className="about-content">
        <h2 className="font-dune">About<br />HackJNU</h2>
        <p>
          The School of Engineering at Jawaharlal Nehru University hosts HackJNU
          every year. On 29–30 January, teams of 2–4 students will have 30 hours
          to turn an idea into a working prototype and show it to the judges.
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
