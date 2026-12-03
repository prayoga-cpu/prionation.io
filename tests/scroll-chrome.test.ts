import { describe, expect, it } from "vitest";
import { CHROME_BARS, initialChromeState, keyboardFocusInBar, nextChromeState, type ChromeState } from "@/lib/ui/scroll-chrome";

const page = { scrollHeight: 3000, clientHeight: 800, compact: true };
const at = (s: ChromeState, scrollTop: number, extra = {}) => nextChromeState(s, { ...page, scrollTop, ...extra });
const run = (tops: number[], extra = {}) => tops.reduce((s, t) => at(s, t, extra), initialChromeState(0));

describe("scroll chrome", () => {
  it("hides after scrolling down past 64px", () => {
    expect(run([20, 40, 60]).hidden).toBe(false);
    expect(run([20, 40, 60, 80, 100]).hidden).toBe(true);
  });

  it("shows again on a scroll up of more than 8px", () => {
    const hidden = run([100, 200, 300]);
    expect(hidden.hidden).toBe(true);
    expect(at(hidden, 295).hidden).toBe(true);
    expect(at(hidden, 285).hidden).toBe(false);
  });

  it("does not hide on a page that barely scrolls", () => {
    expect(run([100, 200, 300], { scrollHeight: 900 }).hidden).toBe(false);
  });

  it("always shows at the top, and clamps iOS rubber-banding", () => {
    expect(at(run([100, 200, 300]), 4).hidden).toBe(false);
    expect(at(run([100, 200]), -60).hidden).toBe(false);
    // over-scroll past the bottom reads as the bottom, not as a scroll up
    const bottom = run([500, 1500, 2200]);
    expect(at(bottom, 2600).hidden).toBe(true);
  });

  it("never hides on desktop or while page scroll is locked", () => {
    expect(run([100, 200, 300], { compact: false }).hidden).toBe(false);
    expect(run([100, 200, 300], { locked: true }).hidden).toBe(false);
  });

  it("ignores jitter smaller than the travel thresholds", () => {
    let s = run([100, 200, 300]);
    s = at(at(at(s, 304), 300), 304);
    expect(s.hidden).toBe(true);
  });
});

describe("keyboard focus in a bar", () => {
  // A stand-in for document.activeElement: inside a bar or not, focused by
  // keyboard (:focus-visible) or by a tap.
  const el = (inBar: boolean, focusVisible: boolean) => ({
    closest: (s: string) => (inBar && s === CHROME_BARS ? {} : null),
    matches: (s: string) => s === ":focus-visible" && focusVisible,
  });

  it("covers both kinds of bar", () => {
    expect(CHROME_BARS).toBe(".pn-chrome-top, .pn-chrome-bottom");
  });

  it("pins the bars only for keyboard focus inside one", () => {
    expect(keyboardFocusInBar(el(true, true))).toBe(true);
    expect(keyboardFocusInBar(el(true, false))).toBe(false); // a tap does not pin a bar
    expect(keyboardFocusInBar(el(false, true))).toBe(false); // focus in the page
    expect(keyboardFocusInBar(null)).toBe(false);
  });

  it("keeps the bars shown while pinned, like a locked page", () => {
    const pinned = keyboardFocusInBar(el(true, true));
    expect(run([100, 200, 300], { locked: pinned }).hidden).toBe(false);
  });
});
