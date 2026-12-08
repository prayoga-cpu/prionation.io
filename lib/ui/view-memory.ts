// What the internal dashboards (Outreach, Finance) remember about a page, so a
// reload or a trip to another page brings back the same view: the filters and
// sort carried in the address, and how far the page was scrolled.
// Pure helpers only; the browser side is components/internal/ViewMemory.tsx.

/** The address parameters that make up a page's "view". Anything else (a notice, a tab of the same list) is left alone. */
export const REMEMBERED_PARAMS: Record<string, readonly string[]> = {
  "/outreach/leads": ["q", "sort", "client", "audience", "market", "outcome", "via", "draft"],
  "/outreach/claude": ["result", "action"],
};

/** Pages whose scroll position is not kept. */
const NO_SCROLL = ["/finance/login", "/outreach/connect"];
export const remembersScroll = (pathname: string) => !NO_SCROLL.some((p) => pathname.startsWith(p));

/**
 * The view part of an address, in a fixed order. A parameter that is present but
 * empty is kept: "search cleared" is a view too, and must not read as "no view".
 */
export function viewOf(search: string, keys: readonly string[]): string {
  const from = new URLSearchParams(search);
  const out = new URLSearchParams();
  for (const k of keys) if (from.has(k)) out.set(k, from.get(k) ?? "");
  return out.toString();
}

/** A saved view put back on an address that carries none, keeping the address's other parameters. */
export function withView(pathname: string, search: string, saved: string, keys: readonly string[]): string {
  const out = new URLSearchParams(viewOf(saved, keys));
  for (const [k, v] of new URLSearchParams(search)) if (!keys.includes(k)) out.append(k, v);
  const q = out.toString();
  return q ? `${pathname}?${q}` : pathname;
}

/** Where to go instead when a page is opened without a view and one was saved; null when the address is fine as it is. */
export function restoreTarget(pathname: string, search: string, saved: string | null): string | null {
  const keys = REMEMBERED_PARAMS[pathname];
  if (!keys || !saved || !viewOf(saved, keys)) return null;
  if (viewOf(search, keys)) return null;
  return withView(pathname, search, saved, keys);
}

export type SavedScroll = { view: string; y: number };

/** The saved scroll offset, only when it was saved for this same view. */
export function scrollFor(raw: string | null, view: string): number {
  if (!raw) return 0;
  try {
    const s = JSON.parse(raw) as Partial<SavedScroll>;
    return s.view === view && typeof s.y === "number" && s.y > 0 ? Math.round(s.y) : 0;
  } catch { return 0; }
}
