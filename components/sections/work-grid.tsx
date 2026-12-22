"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { ProjectCard } from "./project-card";
import { countByFilter, FILTERS, filterHref, filterProjects, parseFilter, type WorkFilter } from "@/lib/filters";
import type { Project } from "@/lib/schemas";

type GridProps = { projects: Project[]; showResults: boolean };

function Tabs({
  filter,
  counts,
  onSelect,
}: {
  filter: WorkFilter;
  counts: Record<WorkFilter, number>;
  onSelect?: (f: WorkFilter, e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-x-1 gap-y-2 border-b border-border">
      {FILTERS.map((f) => {
        const active = f.value === filter;
        return (
          <a
            key={f.value}
            href={`${filterHref(f.value)}#work`}
            aria-current={active ? "true" : undefined}
            onClick={(e) => onSelect?.(f.value, e)}
            className={`-mb-px inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 font-mono text-[13px] transition-colors ${
              active ? "border-accent text-accent" : "border-transparent text-muted hover:text-text"
            }`}
          >
            {f.label}
            <sup className="text-[11px] opacity-80">{counts[f.value]}</sup>
          </a>
        );
      })}
    </div>
  );
}

function Grid({ items, showResults }: { items: Project[]; showResults: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((project, i) => (
          <motion.li
            key={project.slug}
            data-slug={project.slug}
            layout
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            <ProjectCard project={project} index={i} showResults={showResults} priority={i < 3} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

/** Server-rendered, JavaScript-free version: shows everything. Used as the Suspense fallback. */
export function StaticWorkGrid({ projects, showResults }: GridProps) {
  return (
    <>
      <Tabs filter="all" counts={countByFilter(projects)} />
      <Grid items={filterProjects(projects, "all")} showResults={showResults} />
    </>
  );
}

/** Interactive grid: reads and writes ?type= without a server round trip. */
export function WorkGrid({ projects, showResults }: GridProps) {
  const searchParams = useSearchParams();
  const fromUrl = parseFilter(searchParams.get("type"));
  const [filter, setFilter] = useState<WorkFilter>(fromUrl);

  // Back/forward navigation updates the URL; follow it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is the source of truth
    setFilter(fromUrl);
  }, [fromUrl]);

  function select(next: WorkFilter, e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setFilter(next);
    const qs = filterHref(next, searchParams.toString());
    window.history.replaceState(null, "", qs === "?" ? window.location.pathname : `${window.location.pathname}${qs}`);
  }

  const counts = countByFilter(projects);
  const items = filterProjects(projects, filter);
  const label = FILTERS.find((f) => f.value === filter)?.label ?? "All";

  return (
    <>
      <Tabs filter={filter} counts={counts} onSelect={select} />
      <p className="sr-only" aria-live="polite">
        Showing {items.length} {items.length === 1 ? "project" : "projects"}: {label}
      </p>
      <Grid items={items} showResults={showResults} />
    </>
  );
}
