import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*|mailto:[^)\s]+)\)/g;

export type InlinePart = { text: string; href?: string };

/** Splits "text [label](url) text" into parts. Only http(s), mailto and site-relative links are allowed. */
export function parseInline(source: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const match of source.matchAll(LINK)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: source.slice(last, index) });
    parts.push({ text: match[1], href: match[2] });
    last = index + match[0].length;
  }
  if (last < source.length) parts.push({ text: source.slice(last) });
  return parts;
}

export function stripInline(source: string): string {
  return parseInline(source)
    .map((p) => p.text)
    .join("");
}

/** Renders content strings that may contain [label](url) links. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) =>
        part.href ? (
          <a
            key={i}
            href={part.href}
            className="link"
            {...(part.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {part.text}
          </a>
        ) : (
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}
