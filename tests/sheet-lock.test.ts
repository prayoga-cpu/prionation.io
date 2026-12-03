import { describe, expect, it, vi } from "vitest";
import { holdPageForSheet, SHEET_HIDDEN_FROM, type SheetEnv } from "@/lib/ui/sheet-lock";

// A stand-in for window.matchMedia(SHEET_HIDDEN_FROM) that the test can flip, as
// a phone turned to landscape does.
function env({ wide = false, innerWidth = 390, clientWidth = 390, overflow = "", paddingRight = "" } = {}) {
  let listeners: ((e: { matches: boolean }) => void)[] = [];
  const query = {
    matches: wide,
    addEventListener: (_: "change", fn: (e: { matches: boolean }) => void) => void listeners.push(fn),
    removeEventListener: (_: "change", fn: (e: { matches: boolean }) => void) => void (listeners = listeners.filter((l) => l !== fn)),
  };
  const asked: string[] = [];
  const e: SheetEnv = {
    matchMedia: (q) => {
      asked.push(q);
      return query;
    },
    innerWidth,
    root: { clientWidth },
    body: { style: { overflow, paddingRight } },
  };
  const turn = (matches: boolean) => {
    query.matches = matches;
    listeners.forEach((l) => l({ matches }));
  };
  return { e, turn, asked, listening: () => listeners.length };
}

describe("More sheet page lock", () => {
  it("locks the page while open and restores the body's own values", () => {
    const { e } = env({ overflow: "auto", paddingRight: "4px" });
    const release = holdPageForSheet(e, () => {});
    expect(e.body.style.overflow).toBe("hidden");
    release();
    expect(e.body.style).toEqual({ overflow: "auto", paddingRight: "4px" });
  });

  it("closes the sheet when the viewport reaches md, where the sheet and its bar are hidden", () => {
    const { e, turn, asked } = env();
    const close = vi.fn();
    holdPageForSheet(e, close);
    expect(asked).toEqual([SHEET_HIDDEN_FROM]);
    expect(SHEET_HIDDEN_FROM).toBe("(min-width: 768px)");
    turn(false);
    expect(close).not.toHaveBeenCalled();
    turn(true);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("stops listening once released, so a later rotation does nothing", () => {
    const { e, turn, listening } = env();
    const close = vi.fn();
    const release = holdPageForSheet(e, close);
    expect(listening()).toBe(1);
    release();
    expect(listening()).toBe(0);
    turn(true);
    expect(close).not.toHaveBeenCalled();
  });

  it("never locks a page that is already md or wider", () => {
    const { e, listening } = env({ wide: true });
    const close = vi.fn();
    holdPageForSheet(e, close)();
    expect(close).toHaveBeenCalledTimes(1);
    expect(e.body.style.overflow).toBe("");
    expect(listening()).toBe(0);
  });

  it("keeps a classic scrollbar's width as padding, so the page does not shift", () => {
    const { e } = env({ innerWidth: 700, clientWidth: 685 });
    const release = holdPageForSheet(e, () => {});
    expect(e.body.style.paddingRight).toBe("15px");
    release();
    expect(e.body.style.paddingRight).toBe("");
  });

  it("adds no padding where scrollbars overlay the page (phones)", () => {
    const { e } = env();
    holdPageForSheet(e, () => {});
    expect(e.body.style.paddingRight).toBe("");
  });
});
