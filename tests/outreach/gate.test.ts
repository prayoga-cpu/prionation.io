import { describe, expect, it } from "vitest";
import {
  assertPublicUrl, findDuplicate, htmlToText, isPrivateIp, norm, phoneKey, runGate, significantTokens, sourceReasons, staticReasons,
  type Candidate, type SourcePage,
} from "@/lib/outreach/gate";
import type { Lead } from "@/lib/outreach/types";

const HTML = `<html><body><h1>Harbour Freight Co</h1>
<p>We are a family owned 3PL and freight business in Melbourne.</p>
<p>Call us on (03) 9123 4567 or email <a href="mailto:Ops@harbourfreight.example.au">ops@harbourfreight.example.au</a></p>
<script>var hidden = "Secret Logistics"</script></body></html>`;
const page: SourcePage = { html: HTML, text: htmlToText(HTML), finalUrl: "https://harbourfreight.example.au/about" };

const cand = (over: Partial<Candidate> = {}): Candidate => ({
  name: "Harbour Freight Co", company: "Harbour Freight Co", client: "PRIONATION", audience: "G", market: "Australia",
  email: "ops@harbourfreight.example.au", phone: "+61 3 9123 4567", profileUrl: "https://harbourfreight.example.au",
  sourceUrl: "https://harbourfreight.example.au/about", evidence: "We are a family owned 3PL and freight business in Melbourne.", ...over,
});

const lead = (over: Partial<Lead> = {}) => ({ id: "l1", name: "Someone", company: "Other Co", email: "", phone: "", profileUrl: "", doNotContact: false, ...over });

describe("helpers", () => {
  it("norm drops accents and punctuation", () => expect(norm("Café  l'Été!")).toBe("cafe l ete"));
  it("phoneKey compares the last 9 digits whatever the prefix", () => {
    expect(phoneKey("+33 6 29 66 47 39")).toBe(phoneKey("06 29 66 47 39"));
    expect(phoneKey("123")).toBe("");
  });
  it("significantTokens ignores generic words", () => expect(significantTokens("Le Café du Port")).toEqual(["port"]));
  it("isPrivateIp blocks internal ranges", () => {
    for (const ip of ["127.0.0.1", "10.0.0.5", "192.168.1.1", "172.16.0.1", "169.254.169.254", "::1", "fd00::1", "::ffff:10.0.0.1", "192.0.0.8", "192.0.2.10"]) expect(isPrivateIp(ip)).toBe(true);
    for (const ip of ["8.8.8.8", "93.184.216.34", "192.0.78.139", "192.0.66.2"]) expect(isPrivateIp(ip)).toBe(false);
  });
  it("htmlToText decodes numeric entities, so a curly apostrophe matches a quote", () => {
    expect(htmlToText("<p>we&#8217;re here &amp; ready &#x2014; call</p>")).toBe("we\u2019re here & ready \u2014 call");
    expect(norm(htmlToText("<p>you&#8217;re</p>"))).toBe(norm("you\u2019re"));
  });
  it("htmlToText drops scripts", () => expect(htmlToText(HTML)).not.toContain("Secret"));
});

describe("assertPublicUrl", () => {
  it.each([
    ["http://example.com", /https/],
    ["https://user:pw@example.com", /login/],
    ["https://example.com:8443", /port/],
    ["https://localhost/x", /public/],
    ["https://127.0.0.1/", /public/],
    ["https://www.linkedin.com/in/someone", /Social networks/],
    ["https://www.google.com/maps/place/x", /Social networks/],
    ["https://maps.google.com.au/", /Social networks/],
  ])("refuses %s", async (url, why) => {
    await expect(assertPublicUrl(url)).rejects.toThrow(why);
  });
});

describe("staticReasons", () => {
  it("passes a complete candidate", () => expect(staticReasons(cand())).toEqual([]));
  it("needs a way to reach them", () => expect(staticReasons(cand({ email: undefined, phone: undefined, profileUrl: undefined }))[0]).toMatch(/no way to reach/));
  it("rejects placeholders and throwaway emails", () => {
    expect(staticReasons(cand({ name: "unknown" })).join()).toMatch(/name/);
    expect(staticReasons(cand({ email: "a@mailinator.com" })).join()).toMatch(/throwaway/);
  });
  it("needs real evidence", () => expect(staticReasons(cand({ evidence: "ok" })).join()).toMatch(/evidence/));
});

describe("findDuplicate", () => {
  it("matches by email, phone, link or company", () => {
    expect(findDuplicate(cand(), [lead({ email: "OPS@harbourfreight.example.au" })])).toBeTruthy();
    expect(findDuplicate(cand(), [lead({ phone: "0391234567" })])).toBeTruthy();
    expect(findDuplicate(cand(), [lead({ profileUrl: "https://www.harbourfreight.example.au/" })])).toBeTruthy();
    expect(findDuplicate(cand(), [lead({ company: "harbour freight co", name: "Harbour Freight Co" })])).toBeTruthy();
  });
  it("lets a different business through", () => expect(findDuplicate(cand(), [lead()])).toBeUndefined());
});

describe("sourceReasons", () => {
  it("accepts facts the page backs up", () => expect(sourceReasons(cand(), page)).toEqual([]));
  it("refuses a quote that is not on the page", () => expect(sourceReasons(cand({ evidence: "We are the biggest freight company in Australia." }), page).join()).toMatch(/quote was not found/));
  it("refuses a company the page does not name", () => expect(sourceReasons(cand({ company: "Zenith Cargo" }), page).join()).toMatch(/does not mention/));
  it("refuses an email or phone that is not on the page", () => {
    expect(sourceReasons(cand({ email: "boss@harbourfreight.example.au" }), page).join()).toMatch(/email/);
    expect(sourceReasons(cand({ phone: "+61 2 8000 1111" }), page).join()).toMatch(/phone/);
  });
  it("refuses a link from another website that the page does not show", () => expect(sourceReasons(cand({ profileUrl: "https://elsewhere.example.org" }), page).join()).toMatch(/profile link/));
});

describe("runGate", () => {
  const fetchSource = async () => page;
  it("accepts a good candidate and refuses a repeat inside the same batch", async () => {
    const v = await runGate([cand(), cand()], { leads: [], fetchSource });
    expect(v.map((x) => x.status)).toEqual(["accepted", "rejected"]);
    expect(v[1].reasons.join()).toMatch(/Already in the list/);
  });
  it("has no cap on batch size, and reads the pages a few at a time, once each", async () => {
    let calls = 0, running = 0, peak = 0;
    const slow = async () => { calls++; running++; peak = Math.max(peak, running); await new Promise((r) => setTimeout(r, 2)); running--; return page; };
    const many = Array.from({ length: 80 }, (_, i) => cand({ sourceUrl: `https://harbourfreight.example.au/p${i}`, email: i === 0 ? "ops@harbourfreight.example.au" : undefined, company: "Harbour Freight Co", name: `Harbour Freight ${i}` }));
    const v = await runGate(many, { leads: [], fetchSource: slow });
    expect(v).toHaveLength(80);
    expect(calls).toBe(80);
    expect(peak).toBeLessThanOrEqual(8);
  });
  it("refuses a lead that is marked do not contact", async () => {
    const v = await runGate([cand()], { leads: [lead({ email: "ops@harbourfreight.example.au", doNotContact: true }) as Lead], fetchSource });
    expect(v[0].reasons.join()).toMatch(/do not contact/);
  });
  it("refuses when the source cannot be read", async () => {
    const v = await runGate([cand()], { leads: [], fetchSource: async () => { throw new Error("The source page answered 404."); } });
    expect(v[0].status).toBe("rejected");
    expect(v[0].reasons.join()).toMatch(/404/);
  });
});
