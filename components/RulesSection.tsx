import { Users, ScrollText, CodeXml, Ban, Box, Scale, GraduationCap, University, IdCard } from "lucide-react";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    title: "Rules", icon: ScrollText,
    items: [
      { icon: Users, text: "Team size of 1–4 members" },
      { icon: CodeXml, text: "Build during the 24-hour hackathon" },
      { icon: Ban, text: "Original work only, no plagiarism" },
      { icon: Box, text: "Use of open-source tools is allowed" },
      { icon: Scale, text: "Follow the code of conduct" },
    ],
  },
  {
    title: "Eligibility", icon: Users,
    items: [
      { icon: GraduationCap, text: "Open to all undergraduate and postgraduate students" },
      { icon: University, text: "Students from JNU and other recognized institutions" },
      { icon: IdCard, text: "Valid college ID required for verification" },
    ],
  },
];

export default function RulesSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Rules & Eligibility" subtitle="Know the guidelines before you build." />
      <div className="guidelines">
        {groups.map(({ title, icon: Icon, items }) => (
          <div key={title} className="amber-panel">
            <h3><Icon aria-hidden="true" />{title}</h3>
            <ul>
              {items.map(({ icon: Symbol, text }) => (
                <li key={text}><Symbol aria-hidden="true" />{text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
