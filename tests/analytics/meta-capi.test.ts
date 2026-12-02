import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { buildLeadEvent, hashEmail, hashPhone } from "@/lib/analytics/meta-capi";
import { intakeSchema } from "@/lib/forms/schemas";
import { changedSince } from "../../scripts/indexnow.mjs";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

describe("Meta Conversions API payload", () => {
  it("normalises before hashing, the way Meta asks", () => {
    expect(hashEmail("  Marie@Acme.FR ")).toBe(sha("marie@acme.fr"));
    expect(hashPhone("+33 612345678")).toBe(sha("33612345678"));
    // Meta's own example: (650)555-1212 with country code 1.
    expect(hashPhone("+1 (650) 555-1212")).toBe(sha("16505551212"));
  });

  it("builds a website Lead with the shared event id and no raw contact data", () => {
    const body = buildLeadEvent(
      { eventId: "abc", sourceUrl: "https://www.prionation.io/en", email: "a@b.co", phone: "+62 81234567", userAgent: "UA", ip: "1.2.3.4" },
      new Date("2026-12-02T00:00:00Z"),
    );
    const [event] = body.data;
    expect(event).toMatchObject({ event_name: "Lead", event_id: "abc", action_source: "website", event_time: 1796169600 });
    expect(event.user_data.client_user_agent).toBe("UA");
    expect(JSON.stringify(body)).not.toContain("a@b.co");
    expect(JSON.stringify(body)).not.toContain("81234567");
  });
});

describe("intake form payload", () => {
  const base = {
    type: "intake", yourName: "Test Person", email: "test@example.com", whatsapp: "+33 612345678",
    company: "Test Co", teamSize: "Under 20", bottleneck: "Orders are typed twice in Excel.",
    turnstileToken: "dev-bypass", honeypot: "",
  };

  it("accepts what the browser sends when measurement is allowed", () => {
    const parsed = intakeSchema.safeParse({
      ...base, locale: "fr", adConsent: true, metaEventId: "6b118de8-310f-4783-ab3e-7b3527869d11",
      pageUrl: "https://www.prionation.io/fr/blueprint-sprint",
    });
    expect(parsed.success).toBe(true);
    expect(parsed.success && parsed.data.locale).toBe("fr");
  });

  it("still accepts the plain payload, with no consent fields", () => {
    const parsed = intakeSchema.safeParse(base);
    expect(parsed.success).toBe(true);
    expect(parsed.success && parsed.data.adConsent).toBeUndefined();
  });
});

describe("IndexNow: changed pages only", () => {
  it("keeps pages whose lastmod falls inside the window", () => {
    const pages = [
      { loc: "new", lastmod: "2026-12-02" },
      { loc: "edge", lastmod: "2026-11-30" },
      { loc: "old", lastmod: "2026-11-01" },
      { loc: "undated", lastmod: "" },
    ];
    const now = new Date("2026-12-02T10:00:00Z");
    expect(changedSince(pages, 2, now).map((p: { loc: string }) => p.loc)).toEqual(["new", "edge"]);
    expect(changedSince(pages, 60, now)).toHaveLength(3);
  });
});
