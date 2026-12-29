import { CalendarPlus } from "lucide-react";
import { event, links } from "@/app/event";

const milestones = [
  [
    "19 Jan",
    "11:55 PM",
    "Applications close",
    "Add all 2–4 members on Devfolio and upload your idea as a PDF. You have eight slides, including your team introduction.",
  ],
  [
    "21 Jan",
    "Tentative",
    "Shortlist announcement",
    "Selected teams will be invited to the JNU Convention Centre in New Delhi.",
  ],
  [
    "29 Jan",
    "9:00 AM",
    "The build begins",
    "Start your prototype on campus. Show your early progress to the panel and get feedback on your approach.",
  ],
  [
    "30 Jan",
    "3:30 PM finish",
    "Final demos",
    "Walk the judges through your working prototype and the technical choices behind it. The event ends at 3:30 PM.",
  ],
];

function utc(date: string) {
  return new Date(date).toISOString().replace(/[-:]/g, "").replace(".000", "");
}

export default function TimelineSection() {
  const calendar = new URL("https://calendar.google.com/calendar/render");
  calendar.search = new URLSearchParams({
    action: "TEMPLATE",
    text: event.name,
    details: links.devfolio,
    location: event.venue + ", Jawaharlal Nehru University, New Delhi",
    dates: utc(event.start) + "/" + utc(event.end),
    ctz: "Asia/Kolkata",
  }).toString();
  return (
    <section id="timeline" className="section wrap split">
      <div>
        <p className="eyebrow">January 2027 · IST</p>
        <h2>Timeline</h2>
        <a className="outline" href={calendar.href} target="_blank" rel="noopener noreferrer">
          <CalendarPlus size={18} />
          Add to calendar
        </a>
      </div>
      <ol>
        {milestones.map(([date, time, title, detail]) => (
          <li key={date}>
            <div className="date">
              {date}
              <small>{time}</small>
            </div>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
