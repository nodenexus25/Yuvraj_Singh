"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { FILTERS, filterHref, parseFilter, type WorkFilter } from "@/lib/filters";

/**
 * Filter tabs for the server-rendered project list. The cards never re-render on the client:
 * the chosen filter is set as data-filter on the wrapper and CSS hides the other types.
 * The tabs are real links (?type=x#work), so they also work before JavaScript loads.
 */
export function WorkFilters({
  counts,
  children,
}: {
  counts: Record<WorkFilter, number>;
  children: ReactNode;
}) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [changed, setChanged] = useState(false);

  // The page is static, so the URL is read after hydration, and again on back/forward.
  useEffect(() => {
    const sync = () => setFilter(parseFilter(new URLSearchParams(window.location.search).get("type")));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function select(next: WorkFilter, e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setFilter(next);
    setChanged(true);
    const qs = filterHref(next, window.location.search);
    window.history.replaceState(null, "", qs === "?" ? window.location.pathname : `${window.location.pathname}${qs}`);
  }

  const label = FILTERS.find((f) => f.value === filter)?.label ?? "All";

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-x-1 gap-y-2 border-b border-border">
        {FILTERS.map((f) => {
          const active = f.value === filter;
          return (
            <a
              key={f.value}
              href={`${filterHref(f.value)}#work`}
              aria-current={active ? "true" : undefined}
              onClick={(e) => select(f.value, e)}
              className={`-mb-px inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 font-mono text-[13px] transition-colors ${
                active ? "border-accent text-accent" : "border-transparent text-muted hover:text-text"
              }`}
            >
              {f.label}
              <sup className="text-[11px]">{counts[f.value]}</sup>
            </a>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {changed ? `Showing ${counts[filter]} ${counts[filter] === 1 ? "project" : "projects"}: ${label}` : ""}
      </p>
      <div data-filter={filter} data-filter-changed={changed ? "" : undefined}>
        {children}
      </div>
    </>
  );
}
