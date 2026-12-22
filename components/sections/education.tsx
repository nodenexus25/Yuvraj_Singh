import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPeriod } from "@/lib/format";
import type { Content } from "@/lib/schemas";

export function Education({ content, number }: { content: Content; number: string }) {
  return (
    <Reveal as="section" id="education" aria-labelledby="education-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="education-title" number={number} title="Education" />
      <ol className="grid gap-10">
        {content.education.map((e) => (
          <li key={e.id} className="reveal-item grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-8">
            <p className="font-mono text-[13px] text-muted sm:pt-1">
              <time dateTime={e.start}>{formatPeriod(e.start, e.end)}</time>
            </p>
            <div>
              <h3 className="text-lg leading-snug font-semibold text-text">{e.degree}</h3>
              <p className="mt-1 text-[15px] text-muted">
                {e.school}
                {e.location && <span className="font-mono text-[13px]"> · {e.location}</span>}
              </p>
              {e.details.length > 0 && (
                <ul className="mt-3 grid gap-1.5 text-[15px] text-muted">
                  {e.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
