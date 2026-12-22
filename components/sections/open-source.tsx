import Image from "next/image";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon } from "@/lib/icons";
import { getRepos } from "@/lib/github";
import { getExtensionStats, visibleInstalls } from "@/lib/marketplace";
import { formatCompactNumber } from "@/lib/format";
import type { Content } from "@/lib/schemas";

async function GitHubPanel({ content }: { content: Content }) {
  const { user, allowlist } = content.site.github;
  const repos = await getRepos(user, allowlist);
  if (repos.length === 0) return null; // GitHub unreachable: hide rather than show stale or empty data.
  return (
    <div className="reveal-item card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="label flex items-center gap-2 text-muted">
          <GitHubIcon size={14} /> Live from GitHub
        </h3>
        <a href={content.site.socials.github} target="_blank" rel="noopener noreferrer" className="link font-mono text-[12px]">
          @{user}
        </a>
      </div>
      <ul className="divide-y divide-border">
        {repos.map((r) => (
          <li key={r.name}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 items-start justify-between gap-4 py-3"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[14px] text-text group-hover:text-accent">{r.name}</span>
                {r.description && <span className="mt-0.5 line-clamp-1 block text-[13px] text-muted">{r.description}</span>}
              </span>
              <span className="flex shrink-0 items-center gap-3 pt-0.5 font-mono text-[12px] text-muted">
                {r.language && <span>{r.language}</span>}
                <span className="inline-flex items-center gap-1" aria-label={`${r.stars} stars`}>
                  <Star size={12} aria-hidden="true" /> {r.stars}
                </span>
                <span className="inline-flex items-center gap-1" aria-label={`${r.forks} forks`}>
                  <GitFork size={12} aria-hidden="true" /> {r.forks}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function OpenSource({ content, number }: { content: Content; number: string }) {
  const clauduo = content.projects.find((p) => p.slug === "clauduo");
  const stats = await getExtensionStats(content.site.clauduo.marketplaceId);
  const installs = visibleInstalls(stats, content.site.clauduo.minInstallsToShow);

  return (
    <Reveal as="section" id="open-source" aria-labelledby="open-source-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="open-source-title" number={number} title="Open Source" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {clauduo && (
          <article className="reveal-item card card-hover group relative flex flex-col overflow-hidden">
            {clauduo.image && (
              <div className="relative aspect-[16/10] border-b border-border">
                <Image src={clauduo.image.card} alt={clauduo.image.alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-muted">
                {stats && <span className="text-accent">v{stats.version}</span>}
                {installs !== null && <span>{formatCompactNumber(installs)} installs</span>}
                <span>MIT</span>
                <span>No telemetry</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-text">
                <a href={`/work/${clauduo.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                  {clauduo.title}
                </a>
              </h3>
              <p className="mt-2 text-[15px] text-muted">{clauduo.summary}</p>
              {clauduo.disclaimer && <p className="mt-3 text-[13px] text-muted italic">{clauduo.disclaimer}</p>}
              <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                {clauduo.links.marketplace && (
                  <a href={clauduo.links.marketplace} target="_blank" rel="noopener noreferrer" className="btn">
                    Install <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {clauduo.links.code && (
                  <a href={clauduo.links.code} target="_blank" rel="noopener noreferrer" className="btn">
                    <GitHubIcon size={14} /> Source
                  </a>
                )}
              </div>
            </div>
          </article>
        )}
        <GitHubPanel content={content} />
      </div>
    </Reveal>
  );
}
