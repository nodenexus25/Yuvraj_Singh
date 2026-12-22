import { createClient } from "@sanity/client";
import { cacheLife, cacheTag } from "next/cache";
import { apiVersion, dataset, projectId } from "../env";
import { contentQuery } from "./queries";

export const SANITY_CACHE_TAG = "sanity-content";

/**
 * Fetches all content from Sanity. Cached until the publish webhook calls
 * revalidateTag(SANITY_CACHE_TAG), with an hourly fallback refresh.
 */
export async function fetchSanityContent(): Promise<unknown> {
  "use cache";
  cacheTag(SANITY_CACHE_TAG);
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });

  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
    perspective: "published",
    token: process.env.SANITY_API_READ_TOKEN || undefined,
  });
  return client.fetch(contentQuery, {}, { signal: AbortSignal.timeout(8000) });
}
