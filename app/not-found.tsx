import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <div className="card w-full max-w-[640px] overflow-hidden font-mono text-[14px]">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-accent/70" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </span>
          <span className="text-muted">yuvraj@portfolio: ~</span>
        </div>
        <div className="grid gap-2 px-5 py-5 leading-relaxed">
          <p>
            <span className="text-accent">$ </span>
            <span className="text-text">cd this-page</span>
          </p>
          <h1 className="text-text">
            <span className="text-accent">404:</span> no such file or directory
          </h1>
          <p className="text-muted">The page you asked for isn&apos;t here. It may have moved, or the link has a typo.</p>
          <p className="mt-3">
            <span className="text-accent">$ </span>
            <Link href="/" className="link">
              cd ~
            </Link>
            <span className="text-muted">  # back to the home page</span>
          </p>
          <p>
            <span className="text-accent">$ </span>
            <Link href="/#work" className="link">
              ls work
            </Link>
            <span className="text-muted">  # see the projects</span>
          </p>
        </div>
      </div>
    </section>
  );
}
