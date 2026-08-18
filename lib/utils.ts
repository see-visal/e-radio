/**
 * Tiny class-name joiner. Deliberately dependency free — the mockup only ever
 * needs conditional class lists, not full tailwind-merge conflict resolution.
 */
export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}

/** 12400 -> "12.4K" */
export function formatCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}

/** 185 -> "3:05", 4344 -> "1:12:24" */
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

export function greeting(hour: number): string {
  if (hour < 5) return "Late night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Stable non-negative hash, used to pick artwork variants deterministically. */
export function hashOf(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 1_000_003;
  }
  return hash;
}

/** Staggered entrance delay, capped so long lists never feel sluggish. */
export function stagger(index: number, step = 55, max = 520): string {
  return `${Math.min(index * step, max)}ms`;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const shortWeekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
export const shortMonths = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-06-07" -> { year, month (0-based), day } — parsed without timezones. */
export function parseISODate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: month - 1, day };
}

export function toISODate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** "2026-06-07" -> "Monday, June 7, 2026" */
export function formatLongDate(iso: string): string {
  const { year, month, day } = parseISODate(iso);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month, day)).getUTCDay()];
  return `${weekday}, ${MONTHS[month]} ${day}, ${year}`;
}

/** "2026-06-11" -> "Jun 11 · Friday" */
export function formatDayHeading(iso: string): string {
  const { year, month, day } = parseISODate(iso);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month, day)).getUTCDay()];
  return `${shortMonths[month]} ${day} · ${weekday}`;
}

export function monthName(month: number): string {
  return MONTHS[month];
}

/**
 * Days for a month grid that starts on Monday, padded with the neighbouring
 * months so every row has seven cells.
 */
export function monthMatrix(year: number, month: number) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  // Convert Sunday-first (0) to Monday-first (0 = Monday).
  const lead = (firstDay + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const daysInPrev = new Date(Date.UTC(year, month, 0)).getUTCDate();

  const cells: { day: number; iso: string; outside: boolean }[] = [];

  for (let i = lead - 1; i >= 0; i -= 1) {
    const day = daysInPrev - i;
    const m = month === 0 ? 11 : month - 1;
    const y = month === 0 ? year - 1 : year;
    cells.push({ day, iso: toISODate(y, m, day), outside: true });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ day, iso: toISODate(year, month, day), outside: false });
  }
  let next = 1;
  while (cells.length % 7 !== 0 || cells.length < 42) {
    const m = month === 11 ? 0 : month + 1;
    const y = month === 11 ? year + 1 : year;
    cells.push({ day: next, iso: toISODate(y, m, next), outside: true });
    next += 1;
    if (cells.length >= 42) break;
  }
  return cells;
}

/** The Monday-to-Sunday week containing `iso`. */
export function weekOf(iso: string) {
  const { year, month, day } = parseISODate(iso);
  const date = new Date(Date.UTC(year, month, day));
  const offset = (date.getUTCDay() + 6) % 7;
  const monday = new Date(date);
  monday.setUTCDate(date.getUTCDate() - offset);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setUTCDate(monday.getUTCDate() + i);
    return {
      iso: toISODate(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()),
      day: d.getUTCDate(),
      label: shortWeekdays[i],
    };
  });
}
