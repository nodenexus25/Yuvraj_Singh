import { Mail } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { CopyButton } from "@/components/ui/copy-button";
import { ContactForm } from "./contact-form";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/lib/icons";
import type { Content } from "@/lib/schemas";

export function isContactFormEnabled(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export function Contact({ content, number }: { content: Content; number: string }) {
  const { site } = content;
  const formEnabled = isContactFormEnabled();
  return (
    <Reveal
      as="section"
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[640px] py-[clamp(5rem,11vw,8rem)] text-center"
    >
      <p className="reveal-item font-mono text-[15px] text-accent">{number}. What&apos;s Next?</p>
      <h2 id="contact-title" className="reveal-item mt-4 text-[clamp(2.25rem,5.5vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
        {site.contact.heading}
      </h2>
      <p className="reveal-item mx-auto mt-5 max-w-[52ch] text-[17px] text-muted">{site.contact.body}</p>

      <div className="reveal-item mt-10">
        {formEnabled ? (
          <ContactForm />
        ) : (
          <a href={`mailto:${site.email}`} className="btn">
            <Mail size={16} aria-hidden="true" />
            Say hello by email
          </a>
        )}
      </div>

      <div className="reveal-item mt-10 flex flex-col items-center gap-4">
        <div className="flex items-center gap-1 rounded-md border border-border bg-surface py-0.5 pr-0.5 pl-4">
          <a href={`mailto:${site.email}`} className="font-mono text-[14px] break-all text-text hover:text-accent">
            {site.email}
          </a>
          <CopyButton value={site.email} />
        </div>
        <ul className="flex items-center gap-1" aria-label="Profiles">
          <li>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-accent">
              <GitHubIcon size={18} />
            </a>
          </li>
          <li>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-accent">
              <LinkedInIcon size={18} />
            </a>
          </li>
          {site.socials.x && (
            <li>
              <a href={site.socials.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-accent">
                <XIcon size={16} />
              </a>
            </li>
          )}
          <li>
            <a href={site.studio.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-2 font-mono text-[13px] text-muted hover:text-accent">
              {site.studio.name} ↗
            </a>
          </li>
        </ul>
      </div>
    </Reveal>
  );
}
