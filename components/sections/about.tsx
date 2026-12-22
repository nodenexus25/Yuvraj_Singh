import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { InlineText } from "@/components/ui/inline-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { Monogram } from "@/components/ui/monogram";
import { Icon } from "@/lib/icons";
import type { Content } from "@/lib/schemas";

function Portrait({ content }: { content: Content }) {
  const portrait = content.site.about.portrait;
  if (portrait) {
    return (
      <div className="relative mx-auto w-full max-w-[300px] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          sizes="(min-width: 768px) 300px, 70vw"
          className="h-auto w-full"
        />
      </div>
    );
  }
  // No portrait yet: a typeset panel with the monogram, never a placeholder photo.
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden aspect-[4/5] w-full max-w-[300px] items-center md:flex justify-center overflow-hidden rounded-lg border border-border [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      style={{
        background:
          "linear-gradient(160deg, color-mix(in srgb, var(--accent) 12%, var(--surface)), color-mix(in srgb, var(--accent) 2%, var(--bg)))",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(color-mix(in srgb, var(--accent) 20%, transparent) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <Monogram className="relative w-1/2 text-text" title="" />
    </div>
  );
}

export function About({ content, number }: { content: Content; number: string }) {
  const { about } = content.site;
  return (
    <Reveal as="section" id="about" aria-labelledby="about-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="about-title" number={number} title="About Me" />
      <div className="grid gap-12 md:grid-cols-[1fr_260px] md:gap-14 lg:grid-cols-[1fr_300px]">
        <div className="measure grid gap-5 text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="reveal-item">
              <InlineText text={p} />
            </p>
          ))}
          <p className="reveal-item">{about.skillsIntro}</p>
        </div>
        <div className="reveal-item order-first md:order-none">
          <Portrait content={content} />
        </div>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {content.skills.map((group) => (
          <div key={group.label} className="reveal-item">
            <h3 className="label mb-3 text-accent">{group.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 text-[13px] leading-none text-text"
                >
                  <Icon name={item.icon} size={14} className="shrink-0 text-muted" />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
