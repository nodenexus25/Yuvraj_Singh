import { cacheLife } from "next/cache";
import { z } from "zod";

const repoSchema = z.object({
  name: z.string(),
  full_name: z.string(),
  html_url: z.url(),
  description: z.string().nullable(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  language: z.string().nullable(),
  pushed_at: z.string(),
  archived: z.boolean().optional(),
});

export type Repo = {
  name: string;
  url: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
};

export function parseRepo(raw: unknown): Repo | null {
  const result = repoSchema.safeParse(raw);
  if (!result.success) return null;
  const r = result.data;
  return {
    name: r.name,
    url: r.html_url,
    description: r.description,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
    pushedAt: r.pushed_at,
  };
}

async function fetchRepo(owner: string, name: string): Promise<Repo | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${encodeURIComponent(name)}`, {
      headers,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return parseRepo(await res.json());
  } catch {
    return null;
  }
}

/**
 * Only repos on the allowlist are ever shown. Revalidates hourly.
 * Returns an empty list on any failure so the panel can hide itself.
 */
export async function getRepos(owner: string, allowlist: string[]): Promise<Repo[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
  const results = await Promise.all(allowlist.map((name) => fetchRepo(owner, name)));
  return results.filter((r): r is Repo => r !== null);
}
