"use client";

import { useEffect } from "react";
import { initialChromeState, nextChromeState } from "@/lib/ui/scroll-chrome";

/**
 * Hides the phone chrome on scroll down and shows it on the smallest scroll up.
 * It only sets `data-chrome="hidden" | "shown"` on <html>; a bar opts in with
 * the `pn-chrome-top` / `pn-chrome-bottom` class (globals.css), which slides it
 * away below `lg`. From `lg` up nothing moves. The bars are fixed, so hiding
 * them never resizes the scroller (no fake scroll-up to ignore).
 *
 * A hidden bar is `inert` so Tab never lands on something invisible, and focus
 * arriving on one (a screen reader, a programmatic focus) reveals it. Anything
 * that locks page scroll (the mobile menu sets body overflow: hidden, the
 * Outreach "More" sheet too) keeps the bars shown, and so does keyboard focus
 * inside a bar: hiding it would make the focused control inert and drop focus
 * on the page. A tap focuses without :focus-visible, so it does not pin a bar.
 */
const COMPACT = "(max-width: 1023.98px)";
const BARS = ".pn-chrome-top, .pn-chrome-bottom";

const keyboardFocusInBar = () => {
  const el = document.activeElement;
  return el instanceof HTMLElement && el.closest(BARS) !== null && el.matches(":focus-visible");
};

export function useScrollChrome() {
  useEffect(() => {
    const root = document.documentElement;
    const query = window.matchMedia(COMPACT);
    let state = initialChromeState(window.scrollY);
    let frame = 0;

    const apply = (hidden: boolean) => {
      root.dataset.chrome = hidden ? "hidden" : "shown";
      document.querySelectorAll<HTMLElement>(BARS).forEach((el) => el.toggleAttribute("inert", hidden));
    };

    const read = () => {
      frame = 0;
      const scroller = document.scrollingElement ?? root;
      const next = nextChromeState(state, {
        scrollTop: window.scrollY,
        scrollHeight: scroller.scrollHeight,
        clientHeight: window.innerHeight,
        compact: query.matches,
        locked: getComputedStyle(document.body).overflow === "hidden" || keyboardFocusInBar(),
      });
      if (next.hidden !== state.hidden) apply(next.hidden);
      state = next;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    const onFocusIn = (e: FocusEvent) => {
      if (state.hidden && (e.target as HTMLElement).closest?.(BARS)) {
        state = { ...state, hidden: false, direction: 0, anchor: state.last };
        apply(false);
      }
    };

    apply(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    query.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      query.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.chrome;
      document.querySelectorAll<HTMLElement>(BARS).forEach((el) => el.removeAttribute("inert"));
    };
  }, []);
}

/** Mount once per root layout; renders nothing. */
export function ScrollChrome() {
  useScrollChrome();
  return null;
}
