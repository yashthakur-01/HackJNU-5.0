import { Plus } from "lucide-react";
import { links } from "@/app/event";

const faqs = [
  [
    "Who can apply?",
    "Each participant must be an undergraduate enrolled in a regular course at a recognised institution in India. Bring your student ID to campus.",
  ],
  [
    "Can I participate solo?",
    "Form a team of two to four. You can join only one team. The team leader should add everyone before submitting and use the same names on the idea deck and Devfolio.",
  ],
  [
    "What should we include in our idea deck?",
    "Submit a PDF of up to eight slides including the team introduction. Explain the problem, your solution, what makes it original, your tech stack, how you’ll build it, feasibility and impact. You can apply without a prototype.",
  ],
  [
    "Is there a registration fee?",
    "Registration and participation are free. Shortlisted teams compete in person at JNU in New Delhi.",
  ],
  [
    "Can we bring an existing project?",
    "Build your project during the on-site hackathon. You may use libraries, APIs and frameworks. Submit original work and respect intellectual property rights.",
  ],
  [
    "How will our project be judged?",
    "Judges consider originality, real-world impact, feasibility, technical depth, design, user experience and how clearly you present your work.",
  ],
  [
    "What should I bring?",
    "Bring your student ID, laptop, charger and any equipment you need for your prototype. Plan for an overnight build.",
  ],
  [
    "What are the conduct rules?",
    <>
      Treat other participants with respect. Plagiarism, harassment, misconduct and unauthorised
      exploitation can lead to disqualification. Read the{" "}
      <a href={links.conduct}>Devfolio Code of Conduct</a>.
    </>,
  ],
] as const;

export default function FaqSection() {
  return (
    <section id="faq" className="wrap section split">
      <div>
        <p className="eyebrow">Rules &amp; eligibility</p>
        <h2>FAQ</h2>
        <a className="email" href={"mailto:" + links.email}>
          {links.email}
        </a>
      </div>
      <div>
        {faqs.map(([q, a]) => (
          <details key={q} name="questions">
            <summary>
              {q}
              <Plus size={21} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
