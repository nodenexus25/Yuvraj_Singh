import type { Project, ProjectType } from "./schemas";

export type WorkFilter = "all" | ProjectType;

export const FILTERS: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "product", label: "Products" },
  { value: "client", label: "Client Work" },
  { value: "security", label: "Security and AI" },
];

export const TYPE_LABEL: Record<ProjectType, string> = {
  product: "Product",
  client: "Client work",
  security: "Security and AI",
};

/** Reads `?type=` safely: anything unknown falls back to "all". */
export function parseFilter(value: string | string[] | null | undefined): WorkFilter {
  const raw = Array.isArray(value) ? value[0] : value;
  return FILTERS.some((f) => f.value === raw) ? (raw as WorkFilter) : "all";
}

export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function filterProjects(projects: readonly Project[], filter: WorkFilter): Project[] {
  const sorted = sortProjects(projects);
  return filter === "all" ? sorted : sorted.filter((p) => p.type === filter);
}

export function countByFilter(projects: readonly Project[]): Record<WorkFilter, number> {
  const counts: Record<WorkFilter, number> = { all: projects.length, product: 0, client: 0, security: 0 };
  for (const p of projects) counts[p.type] += 1;
  return counts;
}

/** Builds the query string for a filter, keeping other params intact. */
export function filterHref(filter: WorkFilter, current: URLSearchParams | string = ""): string {
  const params = new URLSearchParams(current);
  if (filter === "all") params.delete("type");
  else params.set("type", filter);
  const qs = params.toString();
  return qs ? `?${qs}` : "?";
}
