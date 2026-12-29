// Public event configuration. Paste full invite URLs here and redeploy.
// Empty chat invites automatically offer a request via the event inbox.
export const devfolioSlug = "hackjnu5";
const devfolio = `https://${devfolioSlug}.devfolio.co/`;

export const links = {
  whatsapp: "",
  discord: "",
  instagram: "https://www.instagram.com/hackjnu4.0/",
  linkedin: "https://www.linkedin.com/company/hackjnu-4-0/",
  email: "hackjnu@jnu.ac.in",
  registration: devfolio + "?auto_apply=true",
  devfolio,
  directions: "https://www.google.com/maps/search/?api=1&query=JNU+Convention+Centre+New+Delhi",
  conduct: "https://devfolio.co/code-of-conduct",
  website: "https://hack-jnu-5-0.vercel.app/",
};

export const event = {
  name: "HackJNU 5.0",
  title: "HackJNU 5.0 | 29–30 January 2027 · JNU, New Delhi",
  description:
    "Join the School of Engineering at JNU for a free, 30+ hour hackathon in New Delhi. Apply in teams of 2–4 undergraduates for a share of ₹50,000.",
  organizer: "School of Engineering, Jawaharlal Nehru University",
  venue: "JNU Convention Centre",
  dates: "29–30 January 2027",
  deadline: "2027-01-19T23:55:00+05:30",
  start: "2027-01-29T09:00:00+05:30",
  end: "2027-01-30T15:30:00+05:30",
};

function chatInvite(label: string, invite: string) {
  const subject = encodeURIComponent(event.name + " – " + label + " community invite request");
  return invite || "mailto:" + links.email + "?subject=" + subject;
}

// One source for both menus, the FAQ and the footer.
export const community = [
  { label: "WhatsApp", link: chatInvite("WhatsApp", links.whatsapp) },
  { label: "Discord", link: chatInvite("Discord", links.discord) },
  { label: "Instagram", link: links.instagram },
  { label: "LinkedIn", link: links.linkedin },
  { label: "Email", link: "mailto:" + links.email },
] as const;
