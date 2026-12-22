import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { FallbackPanel } from "@/components/ui/fallback-panel";
import { GitHubIcon } from "@/lib/icons";
import { getContent, getProject, getProjects } from "@/lib/content";
import { TYPE_LABEL } from "@/lib/filters";
import { creativeWorkJsonLd, jsonLdString } from "@/lib/seo";
import { hostname } from "@/lib/format";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return { title: "Project not found" };
  const { project } = found;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", title: project.title, description: project.summary, url: `/work/${project.slug}` },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 md:grid-cols-[180px_1fr] md:gap-10">
      <h2 className="label pt-1 text-accent">{label}</h2>
      <div className="text-muted">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const content = await getContent();
  const { project, next } = found;
  const { caseStudy, links } = project;
  const showResults = project.type !== "client" || content.site.showClientResults;

  const externalLinks = [
    links.live && { href: links.live, label: `Live site · ${hostname(links.live)}` },
    links.marketplace && { href: links.marketplace, label: "VS Code Marketplace" },
    links.site && { href: links.site, label: "Project website" },
    links.studio && { href: links.studio, label: "Mangalayan case study" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));

  return (
    <article className="pt-12 pb-24 sm:pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(creativeWorkJsonLd(project, content)) }} />
      <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 font-mono text-[13px] text-muted hover:text-accent">
        <ArrowLeft size={15} aria-hidden="true" /> All work
      </Link>

      <header className="mt-8">
        <p className="label text-accent">
          {TYPE_LABEL[project.type]} · {project.footer}
        </p>
        <h1 className="mt-3 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.04em] text-text">{project.title}</h1>
        <p className="measure mt-5 text-[18px] text-muted">{project.summary}</p>
        {project.disclaimer && <p className="mt-3 text-[14px] text-muted italic">{project.disclaimer}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          {externalLinks.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn">
              {l.label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
          {links.code && (
            <a href={links.code} target="_blank" rel="noopener noreferrer" className="btn">
              <GitHubIcon size={14} /> Source code
            </a>
          )}
        </div>
      </header>

      <div className="card relative mt-12 aspect-[16/9] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image.hero ?? project.image.card}
            alt={project.image.alt}
            fill
            priority
            sizes="(min-width: 1000px) 936px, 92vw"
            className="object-cover object-top"
          />
        ) : (
          <FallbackPanel title={project.title} kicker={project.kicker} />
        )}
      </div>

      <div className="mt-12">
        <Block label="The problem">
          <p className="measure">{caseStudy.problem}</p>
        </Block>
        <Block label="What I built">
          <ul className="measure grid gap-3">
            {caseStudy.built.map((b) => (
              <li key={b} className="flex gap-3">
                <Check size={16} className="mt-[6px] shrink-0 text-accent" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Block>
        {showResults && caseStudy.results.length > 0 && (
          <Block label="Results">
            <ul className="grid gap-3">
              {caseStudy.results.map((r) => (
                <li key={r} className="text-[17px] text-text">
                  {r}
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block label="Stack">
          <ul className="flex flex-wrap gap-2">
            {caseStudy.stack.map((s) => (
              <li key={s} className="rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[12px] leading-none text-text">
                {s}
              </li>
            ))}
          </ul>
        </Block>
        <Block label="My role">
          <p className="measure">{caseStudy.role}</p>
        </Block>
        {caseStudy.notes.length > 0 && (
          <Block label="Notes">
            {caseStudy.notes.map((note) => (
              <p key={note} className="measure text-[15px]">
                {note}
              </p>
            ))}
          </Block>
        )}
      </div>

      {project.gallery.length > 0 && (
        <section aria-labelledby="screens-title" className="mt-8 border-t border-border pt-8">
          <h2 id="screens-title" className="label mb-6 text-accent">
            Screens
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {project.gallery.map((g) => (
              <li key={g.src}>
                <figure>
                  <div className="card relative aspect-[16/10] overflow-hidden">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 460px, 92vw" className="object-cover object-top" />
                  </div>
                  {g.caption && <figcaption className="mt-2 font-mono text-[12px] text-muted">{g.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      {next.slug !== project.slug && (
        <nav aria-label="Next project" className="mt-16 border-t border-border pt-8">
          <a href={`/work/${next.slug}`} className="group card card-hover flex items-center justify-between gap-6 p-6">
            <span>
              <span className="label block text-muted">Next project</span>
              <span className="mt-2 block text-xl font-semibold text-text group-hover:text-accent">{next.title}</span>
            </span>
            <ArrowRight size={20} className="text-accent" aria-hidden="true" />
          </a>
        </nav>
      )}
    </article>
  );
}
