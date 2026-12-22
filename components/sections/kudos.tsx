import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { confirmedKudos } from "@/lib/content";
import type { Content } from "@/lib/schemas";

/** Renders only confirmed quotes; the page omits this section entirely when there are none. */
export function Kudos({ content, number }: { content: Content; number: string }) {
  const quotes = confirmedKudos(content);
  if (quotes.length === 0) return null;
  return (
    <Reveal as="section" id="kudos" aria-labelledby="kudos-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="kudos-title" number={number} title="Kind Words" />
      <ul className="grid gap-5 md:grid-cols-2">
        {quotes.map((q) => (
          <li key={q.name} className="reveal-item">
            <figure className="card h-full p-6">
              <blockquote className="text-[17px] leading-relaxed text-text">“{q.quote}”</blockquote>
              <figcaption className="mt-4 font-mono text-[13px] text-muted">
                {q.name} · {q.org}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
