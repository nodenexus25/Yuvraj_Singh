import { Download } from "lucide-react";
import { InlineText } from "@/components/ui/inline-text";
import { getExtensionStats, visibleInstalls } from "@/lib/marketplace";
import { formatCompactNumber } from "@/lib/format";
import type { Content } from "@/lib/schemas";

async function resolveStats(content: Content) {
  const { stats } = content.site.hero;
  const needsInstalls = stats.some((s) => s.source === "clauduo-installs");
  const installs = needsInstalls
    ? visibleInstalls(await getExtensionStats(content.site.clauduo.marketplaceId), content.site.clauduo.minInstallsToShow)
    : null;
  return stats
    .map((s) => (s.source === "clauduo-installs" ? (installs === null ? null : { ...s, value: formatCompactNumber(installs) }) : s))
    .filter((s): s is NonNullable<typeof s> => s !== null && s.value !== "");
}

export async function Hero({ content }: { content: Content }) {
  const { hero, cvPath } = content.site;
  const stats = await resolveStats(content);
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-[clamp(3.5rem,11vh,7.5rem)] pb-[clamp(4rem,10vh,6rem)]">
      <p className="mb-5 font-mono text-[15px] text-accent">{hero.greeting}</p>
      <h1 id="hero-title" className="text-[clamp(2.75rem,7.5vw,5.25rem)] leading-[1.05] font-extrabold tracking-[-0.04em] text-text">
        {hero.title}
        <span className="mt-1 block text-muted">{hero.subtitle}</span>
      </h1>
      <div className="measure mt-8 grid gap-4 text-[17px] text-muted">
        {hero.intro.map((p, i) => (
          <p key={i}>
            <InlineText text={p} />
          </p>
        ))}
      </div>

      {stats.length > 0 && (
        <dl className="mt-12 grid max-w-[820px] grid-cols-3 gap-x-3 gap-y-7 sm:gap-x-6">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-border pl-3 sm:pl-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-[clamp(1.5rem,3.6vw,2.4rem)] leading-none font-semibold tracking-tight text-accent">{s.value}</dd>
              <dd className="mt-2 text-[13px] leading-snug text-muted sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-12 flex flex-wrap gap-3">
        <a href="#contact" className="btn">
          Get in touch
        </a>
        <a href="#work" className="btn">
          See the work
        </a>
        <a href={cvPath} className="btn" download>
          <Download size={15} aria-hidden="true" />
          Download CV
        </a>
      </div>
    </section>
  );
}
