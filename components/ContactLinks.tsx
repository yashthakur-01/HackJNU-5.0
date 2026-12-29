import { links } from "@/app/event";

const icons = {
  WhatsApp: (
    <path
      fillRule="evenodd"
      d="M12 1a10.9 10.9 0 0 0-9.4 16.4L1 23l5.8-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.9 16.6l-3.3.9.9-3.2A9 9 0 0 1 12 3ZM8.4 6.8c-.6 0-1.8 1.2-1.8 2.7 0 2.6 4 7.7 8.6 7.7 1.6 0 2.7-1.3 2.7-2.6 0-.4-2.8-1.8-3.1-1.6l-1.3 1.4c-.4.1-3.1-1.4-3.8-3.2l1-1.4c.1-.3-.9-2.6-1.2-2.9Z"
    />
  ),
  Discord: (
    <path
      fillRule="evenodd"
      d="M20 4.5a19 19 0 0 0-5-1.6l-.7 1.5a18 18 0 0 0-4.6 0L9 2.9a19 19 0 0 0-5 1.6C1.2 8.7.4 12.8.8 17a20 20 0 0 0 6.1 3.1l1.3-2-2-1 .5-.4a13 13 0 0 0 10.6 0l.5.4-2 1 1.3 2a20 20 0 0 0 6.1-3.1c.4-4.2-.4-8.3-3.2-12.5ZM8.3 14.8a2 2.35 0 1 1 0-4.7 2 2.35 0 0 1 0 4.7Zm7.4 0a2 2.35 0 1 1 0-4.7 2 2.35 0 0 1 0 4.7Z"
    />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="18" cy="6" r=".45" />
    </g>
  ),
  LinkedIn: (
    <path
      fillRule="evenodd"
      d="M4 1h16q3 0 3 3v16q0 3-3 3H4q-3 0-3-3V4q0-3 3-3ZM5 9v10h3V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.4c0-2.6 3.5-3 3.5 0V19h3v-6.2c0-5-5-4.8-6.5-2.6V9Z"
    />
  ),
};

export default function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "social compact" : "social"}>
      {(
        [
          ["WhatsApp", links.whatsapp],
          ["Discord", links.discord],
          ["Instagram", links.instagram],
          ["LinkedIn", links.linkedin],
        ] as const
      ).map(([name, url]) => {
        const label = url ? name : "Request a " + name + " invite by email";
        const subject = encodeURIComponent("HackJNU 5.0 – " + name + " community invite request");
        return (
          <a
            key={name}
            title={label}
            aria-label={label}
            href={url || "mailto:" + links.email + "?subject=" + subject}
            target={url ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {icons[name]}
            </svg>
            {!compact && (
              <span>
                {name}
                {!url && <small>Request invite by email</small>}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
