import Image from "next/image";
import { ArrowUpRight, GitFork } from "lucide-react";
import { FallbackPanel } from "@/components/ui/fallback-panel";
import type { Project } from "@/lib/schemas";

export function primaryExternalLink(project: Project): { href: string; label: string; kind: "live" | "code" } | null {
  const { live, marketplace, site, code } = project.links;
  if (live) return { href: live, label: `Visit ${project.title} live site`, kind: "live" };
  if (marketplace) return { href: marketplace, label: `${project.title} on the VS Code Marketplace`, kind: "live" };
  if (site) return { href: site, label: `${project.title} website`, kind: "live" };
  if (code) return { href: code, label: `${project.title} source code on GitHub`, kind: "code" };
  return null;
}

export function ProjectCard({
  project,
  index,
  showResults,
  priority = false,
}: {
  project: Project;
  index: number;
  showResults: boolean;
  priority?: boolean;
}) {
  const external = primaryExternalLink(project);
  const number = String(index + 1).padStart(2, "0");
  const result = showResults && project.type === "client" ? project.caseStudy.results[0] : undefined;

  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="pan-frame relative aspect-[16/10] border-b border-border bg-bg">
        {project.image ? (
          <Image
            src={project.image.card}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 92vw"
            priority={priority}
            className={`pan-image object-cover ${project.image.tall ? "is-tall" : ""}`}
          />
        ) : (
          <FallbackPanel title={project.title} kicker={project.kicker} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex h-11 items-center justify-between gap-3">
          <span className="font-mono text-[13px] text-accent">{number}</span>
          {external && (
            <a
              href={external.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={external.label}
              className="relative z-10 -mr-2 inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
            >
              {external.kind === "code" ? <GitFork size={17} aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" />}
            </a>
          )}
        </div>
        <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] text-muted" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h3 className="mt-3 text-lg leading-snug font-semibold text-text">
          <a href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-accent">
            {project.title}
          </a>
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
        {result && <p className="mt-3 text-[13px] leading-snug text-text">{result}</p>}
        {project.disclaimer && <p className="mt-3 text-[12px] leading-snug text-muted italic">{project.disclaimer}</p>}
        <p className="mt-auto pt-5 font-mono text-[12px] tracking-wide text-muted uppercase">{project.footer}</p>
      </div>
    </article>
  );
}
