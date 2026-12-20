"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ContactLinks from "./ContactLinks";

const faqs = [
  {
    q: "Who can take part?",
    a: "Undergraduate and postgraduate students aged 18 or older can join in teams of 2–4. Each member needs a valid student ID.",
  },
  {
    q: "How does shortlisting work?",
    a: "Register and submit your idea deck by 18 January. The first shortlist comes out on 20 January. On 29 January at 6 PM, the organizers select teams for Day 2.",
  },
  {
    q: "What does it cost and what should I bring?",
    a: "Participation is free. Bring your laptop, charger and student ID. The organizers provide meals, snacks, drinks and workspace.",
  },
  {
    q: "Can we build on an existing project?",
    a: "Start your project at the event. You can use existing libraries, frameworks and APIs, but you must write your own project code during the hackathon.",
  },
  {
    q: "Will mentors be available?",
    a: "Yes. Mentors will help you refine your idea and work through technical problems during the hackathon.",
  },
  {
    q: "How will judges evaluate our demo?",
    a: "Show the judges what you built, how it works and who it helps. They assess originality, technical implementation, design and potential impact.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="event-section">
      <SectionHeading title="Frequently Asked Questions" subtitle="29–30 January 2027 · JNU Convention Centre, New Delhi" />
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
          <p>For registration help or collaborations, contact the organizing team.</p>
          <ContactLinks />
        </aside>
      </div>
      <a className="register-link" href="https://www.google.com/maps/search/?api=1&query=JNU+Convention+Centre+New+Delhi" target="_blank" rel="noopener noreferrer">
        Get directions <ArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}
