const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-02" → "Feb 2026", "2023" → "2023" */
export function formatYearMonth(value: string): string {
  const [year, month] = value.split("-");
  if (!month) return year;
  const index = Number(month) - 1;
  return `${MONTHS[index] ?? month} ${year}`;
}

/** Formats a start/end pair. `end === null` means the role is ongoing. */
export function formatPeriod(start?: string, end?: string | null): string {
  if (!start) return "";
  const from = formatYearMonth(start);
  if (end === null) return `${from} – Present`;
  if (end === undefined) return from;
  const to = formatYearMonth(end);
  return from === to ? from : `${from} – ${to}`;
}

/** Machine-readable value for <time dateTime>. */
export function isoYearMonth(value: string): string {
  return value;
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en", { notation: value >= 10000 ? "compact" : "standard" }).format(value);
}

export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
