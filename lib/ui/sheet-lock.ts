/**
 * Holds the page still while the Outreach "More" sheet is open on a phone
 * (app/outreach/components/NavTabs.tsx), and lets go of it again. Free of React
 * and of the real DOM, so it is unit-tested with stand-ins.
 *
 * Traps this encodes:
 *  - the sheet and the bar it opens from are `md:hidden`: if the viewport
 *    reaches md while the sheet is open (a phone turned to landscape, a window
 *    widened), nothing on screen could close it and the page would stay
 *    locked. Reaching md closes the sheet instead;
 *  - letting go restores the body's own inline values, not empty strings;
 *  - where the browser draws a classic scrollbar, hiding the overflow removes
 *    it and the page would shift sideways: its width is kept as padding.
 */
export const SHEET_HIDDEN_FROM = "(min-width: 768px)";

type Change = { matches: boolean };
type MediaQuery = {
  matches: boolean;
  addEventListener(type: "change", listener: (e: Change) => void): void;
  removeEventListener(type: "change", listener: (e: Change) => void): void;
};

export type SheetEnv = {
  matchMedia(query: string): MediaQuery;
  innerWidth: number;
  root: { clientWidth: number };
  body: { style: { overflow: string; paddingRight: string } };
};

/** Locks page scroll for the sheet; `close` runs if the viewport reaches md. Returns the release. */
export function holdPageForSheet(env: SheetEnv, close: () => void): () => void {
  const wide = env.matchMedia(SHEET_HIDDEN_FROM);
  if (wide.matches) {
    close();
    return () => {};
  }
  const { style } = env.body;
  const saved = { overflow: style.overflow, paddingRight: style.paddingRight };
  const scrollbar = env.innerWidth - env.root.clientWidth;
  style.overflow = "hidden";
  if (scrollbar > 0) style.paddingRight = `${scrollbar}px`;
  const onChange = (e: Change) => {
    if (e.matches) close();
  };
  wide.addEventListener("change", onChange);
  return () => {
    wide.removeEventListener("change", onChange);
    style.overflow = saved.overflow;
    style.paddingRight = saved.paddingRight;
  };
}
