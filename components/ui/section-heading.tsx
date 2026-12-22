export function SectionHeading({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <h2 id={id} className="reveal-item mb-10 flex items-center gap-4 text-[clamp(1.5rem,3.2vw,2rem)] font-bold tracking-tight text-text">
      <span className="font-mono text-[0.7em] font-normal text-accent">{number}.</span>
      <span className="whitespace-nowrap">{title}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </h2>
  );
}
