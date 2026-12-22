/** "YSR" monogram, drawn as strokes so it renders identically everywhere (also used for the favicon). */
export function Monogram({ className, title = "YSR" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 32" className={className} role="img" aria-label={title} fill="none">
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M4 6 L12 16 L20 6 M12 16 V26" />
        <path d="M38.5 9.5 C37 7 34.6 6 32 6 C27.8 6 25.4 8.2 25.4 11 C25.4 17.6 39 14.6 39 20.8 C39 24 36 26 32 26 C28.9 26 26.4 24.8 24.8 22.6" />
        <path d="M45 26 V6 H52.5 C56.7 6 58.8 8.4 58.8 11.5 C58.8 14.6 56.7 17 52.5 17 H45 M52 17 L59.5 26" />
      </g>
      <rect x="4" y="29" width="10" height="2.4" fill="var(--accent)" />
    </svg>
  );
}
