import { describe, expect, it } from "vitest";
import { exactLabel, relativeLabel } from "@/lib/internal/time";

const now = new Date("2026-12-02T10:30:00.000Z");
const ago = (ms: number) => new Date(now.getTime() - ms);
const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const label = (ms: number) => relativeLabel(ago(ms), now, "en-AU", "Australia/Melbourne");

describe("relativeLabel", () => {
  it("says Just now for the first minute, and for a clock slightly ahead", () => {
    expect(label(0)).toBe("Just now");
    expect(label(59_000)).toBe("Just now");
    expect(label(-5_000)).toBe("Just now");
  });
  it("counts minutes, hours, days and weeks", () => {
    expect(label(MIN)).toBe("1 min ago");
    expect(label(5 * MIN)).toBe("5 mins ago");
    expect(label(59 * MIN)).toBe("59 mins ago");
    expect(label(HOUR)).toBe("1 hour ago");
    expect(label(3 * HOUR)).toBe("3 hours ago");
    expect(label(DAY)).toBe("Yesterday");
    expect(label(4 * DAY)).toBe("4 days ago");
    expect(label(7 * DAY)).toBe("1 week ago");
    expect(label(15 * DAY)).toBe("2 weeks ago");
  });
  it("shows a date in the viewer's own format after a month, with the year only when it is another year", () => {
    expect(label(40 * DAY)).toBe("23 Oct");
    expect(relativeLabel(new Date("2025-06-01T00:00:00Z"), now, "en-GB", "Australia/Melbourne")).toBe("1 Jun 2025");
    expect(relativeLabel(new Date("2026-10-23T10:00:00Z"), now, "en-US", "America/New_York")).toBe("Oct 23");
  });
});

describe("exactLabel", () => {
  it("uses the viewer's time zone and format, to the second, with the zone", () => {
    const t = new Date("2026-12-02T10:25:03.000Z");
    expect(exactLabel(t, "en-AU", "Australia/Melbourne")).toMatch(/Wednesday.*2 December 2026.*9:25:03 pm AEDT/i);
    expect(exactLabel(t, "en-US", "America/New_York")).toMatch(/Wednesday, December 2, 2026.*5:25:03 AM/);
  });
});
