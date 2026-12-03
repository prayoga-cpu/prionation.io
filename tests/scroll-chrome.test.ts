import { describe, expect, it } from "vitest";
import { initialChromeState, nextChromeState, type ChromeState } from "@/lib/ui/scroll-chrome";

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
