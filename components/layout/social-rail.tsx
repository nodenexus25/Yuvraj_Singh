import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/lib/icons";
import type { Site } from "@/lib/schemas";

/** Slim fixed rail at 1280px and up. */
export function SocialRail({ site }: { site: Site }) {
  const items = [
    { href: site.socials.github, label: "GitHub", icon: <GitHubIcon size={18} />, external: true },
    { href: site.socials.linkedin, label: "LinkedIn", icon: <LinkedInIcon size={18} />, external: true },
    ...(site.socials.x ? [{ href: site.socials.x, label: "X", icon: <XIcon size={16} />, external: true }] : []),
    { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={18} aria-hidden="true" />, external: false },
  ];
  return (
    <aside aria-label="Profiles" className="no-print fixed bottom-0 left-8 z-30 hidden flex-col items-center gap-2 xl:flex">
      <ul className="flex flex-col items-center gap-1">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className="inline-flex size-11 items-center justify-center rounded-md text-muted transition-[color,transform] hover:-translate-y-0.5 hover:text-accent"
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {item.icon}
            </a>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="h-24 w-px bg-border" />
    </aside>
  );
}
