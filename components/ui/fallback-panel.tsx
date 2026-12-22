/**
 * Designed stand-in when a project has no real screenshot:
 * the project name set in type on a tinted panel. Never a stock or fake image.
 */
export function FallbackPanel({ title, kicker, index }: { title: string; kicker?: string; index?: string }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5"
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--accent) 10%, var(--surface)), color-mix(in srgb, var(--accent) 3%, var(--bg)))",
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(color-mix(in srgb, var(--accent) 22%, transparent) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <span className="label relative text-accent">{kicker ?? "Project"}</span>
      <span className="relative text-[clamp(1.4rem,2.6vw,1.9rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
        {title}
      </span>
      {index && (
        <span className="absolute right-5 bottom-4 font-mono text-5xl font-bold text-accent/15 select-none">{index}</span>
      )}
    </div>
  );
}
