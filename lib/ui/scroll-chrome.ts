/**
 * Decision logic for the bars that give way to the page on a phone (top bar,
 * bottom tab bar): scrolling down hides them, the smallest scroll back up
 * brings them back, as in a feed app. Pure, so it is unit-tested; the DOM
 * wiring is `hooks/useScrollChrome.ts`.
 *
 * Traps this encodes:
 *  - a page that barely scrolls must keep its bars (hiding them would leave no
 *    way to bring them back): under MIN_SCROLLABLE px of scroll they stay;
 *  - iOS rubber-banding reports a negative scrollTop at the top and an
 *    over-large one at the bottom: both are clamped before comparing;
 *  - the top of the page always shows the bars;
 *  - a direction change restarts the travel count, so a flick up of a few
 *    pixels shows them but jitter while reading does not toggle them.
 */
export const HIDE_AFTER = 64;
export const HIDE_TRAVEL = 10;
export const SHOW_TRAVEL = 8;
export const MIN_SCROLLABLE = 200;

/** The bars that give way: a bar opts in with one of these classes (globals.css). */
export const CHROME_BARS = ".pn-chrome-top, .pn-chrome-bottom";

/**
 * Keyboard focus inside a bar keeps the bars shown: hiding that bar would make
 * the focused control inert and drop focus on the page. A tap focuses without
 * :focus-visible, so it does not pin a bar.
 */
export function keyboardFocusInBar(active: { closest(selector: string): unknown; matches(selector: string): boolean } | null): boolean {
  return !!active && active.closest(CHROME_BARS) !== null && active.matches(":focus-visible");
}

export type ChromeState = { last: number; anchor: number; direction: 0 | 1 | -1; hidden: boolean };

export const initialChromeState = (top = 0): ChromeState => ({
  last: Math.max(0, top),
  anchor: Math.max(0, top),
  direction: 0,
  hidden: false,
});

export function nextChromeState(
  prev: ChromeState,
  input: { scrollTop: number; scrollHeight: number; clientHeight: number; compact: boolean; locked?: boolean },
): ChromeState {
  const max = Math.max(0, input.scrollHeight - input.clientHeight);
  const top = Math.min(Math.max(0, input.scrollTop), max);
  if (!input.compact || input.locked || max < MIN_SCROLLABLE || top <= SHOW_TRAVEL) {
    return { last: top, anchor: top, direction: 0, hidden: false };
  }
  let { direction, anchor, hidden } = prev;
  const delta = top - prev.last;
  if (delta !== 0) {
    const next = delta > 0 ? 1 : -1;
    if (next !== direction) {
      direction = next;
      anchor = prev.last;
    }
  }
  const travel = top - anchor;
  if (direction > 0 && travel > HIDE_TRAVEL && top > HIDE_AFTER) hidden = true;
  else if (direction < 0 && -travel > SHOW_TRAVEL) hidden = false;
  return { last: top, anchor, direction, hidden };
}
