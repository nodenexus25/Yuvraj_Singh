import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";
import { isSanityConfigured } from "@/sanity/env";

const knownSlugs = new Set(projects.map((p) => p.slug));

/**
 * Case-study pages stream, and a streamed response starts with a 200 before the page can call
 * notFound(). Checking the slug here, before rendering, gives unknown projects a real 404.
 * With Sanity on, slugs can come from the CMS, so the page's own notFound() (noindex) handles them.
 */
export function proxy(request: NextRequest) {
  if (isSanityConfigured()) return;
  const slug = decodeURIComponent(request.nextUrl.pathname.split("/")[2] ?? "");
  // Files in public/work (screenshots) share the /work prefix: never touch them.
  if (!slug || slug.includes(".") || knownSlugs.has(slug)) return;
  return NextResponse.rewrite(new URL("/_missing", request.url), { status: 404 });
}

export const config = {
  // Slugs only: paths with a dot are files in public/work.
  matcher: "/work/:slug([^/.]+)",
};
