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
  if (!slug || knownSlugs.has(slug)) return;
  return NextResponse.rewrite(new URL("/_missing", request.url), { status: 404 });
}

export const config = {
  matcher: "/work/:slug",
};
