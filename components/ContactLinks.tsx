import { Mail } from "lucide-react";

const contacts = [
  { name: "Email", label: "hackjnu@jnu.ac.in", href: "mailto:hackjnu@jnu.ac.in", icon: <Mail /> },
  {
    name: "Instagram", label: "@hackjnu", href: "https://www.instagram.com/hackjnu4.0/",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.6" /><circle cx="18" cy="6" r=".5" />
    </svg>,
  },
  {
    name: "LinkedIn", label: "HackJNU", href: "https://www.linkedin.com/company/hackjnu-4-0/",
    icon: <svg viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M4 1h16q3 0 3 3v16q0 3-3 3H4q-3 0-3-3V4q0-3 3-3ZM5 9v10h3V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.4c0-2.6 3.5-3 3.5 0V19h3v-6.2c0-5-5-4.8-6.5-2.6V9Z" />
    </svg>,
  },
];

export default function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="contact-links">
      {contacts.map(({ name, label, href, icon }) => (
        <a key={name} href={href} aria-label={compact ? name : undefined}>
          <span aria-hidden="true">{icon}</span>
          {!compact && label}
        </a>
      ))}
    </div>
  );
}
