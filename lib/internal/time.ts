// Time labels for the internal pages (Outreach, Finance). Timestamps are stored
// in UTC; what a person sees is worked out in the browser, in the time zone and
// the date and time format of their own device.

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"} ago`;

/**
 * "Just now", "5 mins ago", "3 hours ago", "Yesterday", "4 days ago", "2 weeks ago",
 * and a plain date once it is older than about a month, the way Instagram shows
 * the age of a post. `locale` and `timeZone` default to the device's own.
 */
export function relativeLabel(then: Date, now: Date, locale?: string, timeZone?: string): string {
  const diff = now.getTime() - then.getTime();
  if (diff < MIN) return "Just now"; // also covers a device clock a little behind the server
  if (diff < HOUR) return plural(Math.floor(diff / MIN), "min");
  if (diff < DAY) return plural(Math.floor(diff / HOUR), "hour");
  const days = Math.floor(diff / DAY);
  if (days === 1) return "Yesterday";
  if (days < 7) return plural(days, "day");
  if (days < 30) return plural(Math.floor(days / 7), "week");
  const sameYear = then.getFullYear() === now.getFullYear();
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }), timeZone }).format(then);
}

/** The full date and time in the device's format and time zone, to the second, with the zone name. */
export function exactLabel(then: Date, locale?: string, timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "long", timeZone }).format(then);
}

/** A short date and time in the device's format, for places that show it without the "x ago" wording. */
export function shortLabel(then: Date, locale?: string, timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone }).format(then);
}

/** The device's time zone name, e.g. "Australia/Melbourne". */
export const deviceZone = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone;
