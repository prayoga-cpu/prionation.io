import { describe, expect, it } from "vitest";
import { REMEMBERED_PARAMS, remembersScroll, restoreTarget, scrollFor, viewOf, withView } from "@/lib/ui/view-memory";

const LEADS = "/outreach/leads";
const keys = REMEMBERED_PARAMS[LEADS];

describe("view memory", () => {
  it("keeps only the view parameters, in a fixed order", () => {
    expect(viewOf("?msg=Done&market=Bali&show=archived&q=cafe", keys)).toBe("q=cafe&market=Bali");
    expect(viewOf("market=Bali&q=cafe", keys)).toBe(viewOf("q=cafe&market=Bali", keys));
  });

  it("treats a cleared search as a view, not as no view", () => {
    expect(viewOf("q=&sort=Newest+first", keys)).toBe("q=&sort=Newest+first");
    expect(viewOf("msg=Saved", keys)).toBe("");
  });

  it("puts a saved view back on a bare address and keeps the notice and the list", () => {
    expect(restoreTarget(LEADS, "", "q=&sort=Name&market=Bali")).toBe("/outreach/leads?q=&sort=Name&market=Bali");
    expect(restoreTarget(LEADS, "show=archived&msg=2+archived", "market=Bali")).toBe("/outreach/leads?market=Bali&show=archived&msg=2+archived");
  });

  it("leaves an address alone when it already has a view, when nothing is saved, or on other pages", () => {
    expect(restoreTarget(LEADS, "via=Claude", "market=Bali")).toBeNull();
    expect(restoreTarget(LEADS, "q=", "market=Bali")).toBeNull();
    expect(restoreTarget(LEADS, "", null)).toBeNull();
    expect(restoreTarget(LEADS, "", "msg=Saved")).toBeNull();
    expect(restoreTarget("/outreach/sending", "", "connected=1")).toBeNull();
  });

  it("drops parameters that are not part of the view from a saved value", () => {
    expect(withView(LEADS, "", "market=Bali&error=x", keys)).toBe("/outreach/leads?market=Bali");
  });

  it("restores a scroll offset only for the view it was saved in", () => {
    const raw = JSON.stringify({ view: "market=Bali", y: 1840.4 });
    expect(scrollFor(raw, "market=Bali")).toBe(1840);
    expect(scrollFor(raw, "market=Jakarta")).toBe(0);
    expect(scrollFor("not json", "")).toBe(0);
    expect(scrollFor(null, "")).toBe(0);
  });

  it("does not keep the scroll of sign-in pages", () => {
    expect(remembersScroll("/finance/login")).toBe(false);
    expect(remembersScroll("/outreach/leads")).toBe(true);
  });
});
