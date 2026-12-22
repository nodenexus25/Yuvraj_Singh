import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { isSanityConfigured } from "@/sanity/env";
import { Studio } from "./studio";

export const metadata: Metadata = { title: "Studio", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ tool: [] as string[] }];
}

/** Marks the route as rendered per request; the Studio is a client app, so nothing is lost. */
async function RequestTime() {
  await connection();
  return null;
}

export default function StudioPage() {
  const marker = (
    <Suspense fallback={null}>
      <RequestTime />
    </Suspense>
  );
  if (isSanityConfigured()) {
    return (
      <>
        {marker}
        <Studio />
      </>
    );
  }

  return (
    <section className="mx-auto max-w-[560px] py-24">
      <div className="card p-6 font-mono text-[13px] leading-relaxed">
        <p>
          <span className="text-accent">$ </span>sanity status
        </p>
        <p className="mt-2 text-text">The content studio is switched off.</p>
        <p className="mt-3 text-muted">
          The site reads its content from the files in <code>content/</code>. To edit it here instead, create a new
          Sanity project, set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>, run the seed script, and redeploy. The
          README has the steps.
        </p>
        <p className="mt-4">
          <span className="text-accent">$ </span>
          <Link href="/" className="link">
            cd ~
          </Link>
        </p>
      </div>
      {marker}
    </section>
  );
}
