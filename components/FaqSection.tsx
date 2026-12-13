"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ContactLinks from "./ContactLinks";

const faqs = [
  {
    q: "Who can participate in HackJNU 5.0?",
    a: "HackJNU 5.0 is open to all undergraduate and postgraduate students from JNU and other recognized institutions.",
  },
  {
    q: "What is the team size?",
    a: "You can participate solo or in a team of up to four students. You can also find teammates through our Discord community.",
  },
  {
    q: "Is there a registration fee?",
    a: "Registration and participation are free. Shortlisted teams receive meals, workspace, Wi-Fi and hacker kits.",
  },
  {
    q: "Can I work on a previous project?",
    a: "Build your project during the 24-hour hackathon. You may use open-source tools and public APIs with disclosure.",
  },
  {
    q: "What are the judging criteria?",
    a: "Judges score originality (30%), technical depth (30%), practical impact (20%) and the presentation and demo (20%).",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="event-section">
      <SectionHeading title="Frequently Asked Questions" subtitle="Got questions? We’ve got answers." />
      <div className="faq-columns">
        <div className="questions">
          {faqs.map(({ q, a }, index) => (
            <div key={q} className={open === index ? "amber-panel" : ""}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={`answer-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  {q}<ChevronDown aria-hidden="true" />
                </button>
              </h3>
              <p id={`answer-${index}`} hidden={open !== index}>{a}</p>
            </div>
          ))}
        </div>
        <aside>
          <h3>Get in touch</h3>
          <p>For any queries or collaborations, reach out to us.</p>
          <ContactLinks />
        </aside>
      </div>
      <a className="register-link" href="https://hackjnu40.vercel.app/" target="_blank" rel="noopener noreferrer">
        Register Interest <ArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}
