import { Users, ScrollText, CodeXml, Ban, Box, Scale, GraduationCap, University, IdCard } from "lucide-react";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    title: "Rules", icon: ScrollText,
    items: [
      { icon: Users, text: "Form a team of 2–4 students." },
      { icon: CodeXml, text: "Write all project code during the hackathon." },
      { icon: Ban, text: "Submit original work and respect intellectual property rights." },
      { icon: Box, text: "You may use existing libraries, frameworks and APIs." },
      { icon: Scale, text: "Submit by 3 PM IST on 30 January and attend final presentations." },
    ],
  },
  {
    title: "Eligibility", icon: Users,
    items: [
      { icon: GraduationCap, text: "You must be an undergraduate or postgraduate student." },
      { icon: University, text: "Participants must be at least 18 years old." },
      { icon: IdCard, text: "Bring a valid student ID for registration." },
    ],
  },
];

export default function RulesSection() {
  return (
    <section className="event-section">
      <SectionHeading title="Rules & Eligibility" subtitle="Follow the code of conduct. Rule violations or unethical conduct lead to disqualification." />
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
