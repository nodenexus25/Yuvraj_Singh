import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/lib/icons";
import type { Content } from "@/lib/schemas";

export function Services({ content, number }: { content: Content; number: string }) {
  return (
    <Reveal as="section" id="services" aria-labelledby="services-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="services-title" number={number} title="What I Do" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {content.services.map((s, i) => (
          <li key={s.title} className="reveal-item card card-hover flex flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <Icon name={s.icon} size={20} className="text-muted" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-text">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
