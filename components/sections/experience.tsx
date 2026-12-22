import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Terminal } from "@/components/terminal/terminal";
import { formatPeriod } from "@/lib/format";
import type { Content, Experience as Role } from "@/lib/schemas";

function Company({ role }: { role: Role }) {
  if (!role.companyUrl) return <span className="text-accent">@ {role.company}</span>;
  return (
    <a href={role.companyUrl} target="_blank" rel="noopener noreferrer" className="link no-underline hover:underline">
      @ {role.company}
    </a>
  );
}

export function Experience({ content, number }: { content: Content; number: string }) {
  const roles = content.experience.filter((e) => e.kind === "role");
  const earlier = content.experience.filter((e) => e.kind === "earlier");
  return (
    <Reveal as="section" id="experience" aria-labelledby="experience-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="experience-title" number={number} title="Where I've Worked" />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-12">
        <ol className="relative border-l border-border">
          {roles.map((role) => {
            const period = formatPeriod(role.start, role.end);
            return (
              <li key={role.id} className="reveal-item relative pb-12 pl-8 last:pb-10">
                <span aria-hidden="true" className="absolute top-2 -left-[5px] size-[9px] rounded-full border-2 border-accent bg-bg" />
                <h3 className="text-lg leading-snug font-semibold text-text">
                  {role.role} <Company role={role} />
                </h3>
                <p className="mt-1 font-mono text-[13px] text-muted">
                  {role.start && <time dateTime={role.start}>{period}</time>}
                  {role.location && <span> · {role.location}</span>}
                </p>
                {role.summary && <p className="mt-3 text-muted">{role.summary}</p>}
                {role.bullets.length > 0 && (
                  <ul className="mt-4 grid gap-2.5">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[15px] text-muted">
                        <Check size={16} className="mt-[5px] shrink-0 text-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          {earlier.map((e) => (
            <li key={e.id} className="reveal-item relative pl-8">
              <span aria-hidden="true" className="absolute top-2 -left-[4px] size-[7px] rounded-full bg-border" />
              <p className="label text-muted">Earlier</p>
              <p className="mt-1 text-[15px] text-muted">
                <span className="font-semibold text-text">
                  {e.role}, {e.company}.
                </span>{" "}
                {e.summary}
              </p>
            </li>
          ))}
        </ol>
        <div className="reveal-item lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
          <Terminal content={content} />
        </div>
      </div>
    </Reveal>
  );
}
