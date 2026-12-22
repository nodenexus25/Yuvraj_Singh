import { cacheLife } from "next/cache";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/lib/icons";
import type { Site } from "@/lib/schemas";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ site }: { site: Site }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-muted">
          © <CurrentYear /> {site.name}. Designed and built by me.
        </p>
        <div className="flex items-center gap-1 xl:hidden">
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex size-11 items-center justify-center text-muted hover:text-accent">
            <GitHubIcon size={17} />
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex size-11 items-center justify-center text-muted hover:text-accent">
            <LinkedInIcon size={17} />
          </a>
          {site.socials.x && (
            <a href={site.socials.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="inline-flex size-11 items-center justify-center text-muted hover:text-accent">
              <XIcon size={15} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
