import { cacheLife } from "next/cache";
import { z } from "zod";

const responseSchema = z.object({
  results: z
    .array(
      z.object({
        extensions: z.array(
          z.object({
            displayName: z.string().optional(),
            versions: z.array(z.object({ version: z.string() })).min(1),
            statistics: z.array(z.object({ statisticName: z.string(), value: z.number() })).optional(),
          }),
        ),
      }),
    )
    .min(1),
});

export type ExtensionStats = { version: string; installs: number };

export function parseMarketplaceResponse(raw: unknown): ExtensionStats | null {
  const parsed = responseSchema.safeParse(raw);
  if (!parsed.success) return null;
  const ext = parsed.data.results[0].extensions[0];
  if (!ext) return null;
  const installs = ext.statistics?.find((s) => s.statisticName === "install")?.value;
  return { version: ext.versions[0].version, installs: typeof installs === "number" ? Math.round(installs) : 0 };
}

/** Version and install count from the VS Code Marketplace. Revalidates every six hours; null on failure. */
export async function getExtensionStats(extensionId: string): Promise<ExtensionStats | null> {
  "use cache";
  cacheLife({ stale: 900, revalidate: 21600, expire: 172800 });
  try {
    const res = await fetch("https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json;api-version=7.2-preview.1" },
      body: JSON.stringify({ filters: [{ criteria: [{ filterType: 7, value: extensionId }] }], flags: 914 }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return parseMarketplaceResponse(await res.json());
  } catch {
    return null;
  }
}

/** The installs figure is shown only when it is known and at least the configured minimum. */
export function visibleInstalls(stats: ExtensionStats | null, minimum: number): number | null {
  if (!stats || stats.installs < minimum) return null;
  return stats.installs;
}
