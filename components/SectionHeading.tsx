export default function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="event-heading">
      <h2 className="font-dune">{title}</h2>
      <p>{subtitle}</p>
    </header>
  );
}
