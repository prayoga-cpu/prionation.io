import limits from "./template-limits.json";

// What each free workbook cannot do, next to what a system built for the business
// can. Shown under the download on /templates/<slug>. One row = [the file can't,
// your own system can].
type Row = [string, string];

export function templateLimits(slug: string, locale: string): Row[] {
  const byLocale = (limits as unknown as Record<string, Record<string, Row[]>>)[slug];
  return byLocale?.[locale] ?? byLocale?.en ?? [];
}
