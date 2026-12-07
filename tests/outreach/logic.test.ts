import { describe, expect, it } from "vitest";
import {
  addDays, afterSend, byChannel, dueFollowUps, fillTemplate, isConnectNote, nextTemplate,
  placeholders, readyDraft, repliesWaiting, sendOptions, sentThisWeek, sequenceFor, splitSubject, weekStart,
} from "@/lib/outreach/logic";
import type { Lead, Template, Touch } from "@/lib/outreach/types";

const lead = (over: Partial<Lead> = {}): Lead => ({
  id: "l1", name: "Ana Example", role: "Owner", company: "Sample Co", client: "PRIONATION", audience: "G",
  market: "France", platform: "LinkedIn", addedVia: "", profileUrl: "", email: "", phone: "", otherContact: "", detail: "",
  channel: "LinkedIn", lastTemplate: "", step: "", firstTouch: "", nextFollowUp: "", replied: false,
  optedIn: false, doNotContact: false, archived: false, addedAt: "2026-12-01T09:00:00.000Z", outcome: "Not contacted", owner: "CEO", notes: "", pipelineUrl: "",
  followupIds: "", draft: "", draftTemplate: "", notionUrl: "", ...over,
});

const tpl = (code: string, day: number, order: number, over: Partial<Template> = {}): Template => ({
  id: code, code, client: "PRIONATION", product: "Sprint", audience: "G", channel: "LinkedIn",
  step: "Follow-up", day, lang: "EN", message: "", notes: "", active: true, order, stage: "", ...over,
});

const templates = [
  tpl("M01", 0, 1, { step: "Connect note" }),
  tpl("M02", 3, 2),
  tpl("M03", 7, 3),
  tpl("M04", 0, 4, { channel: "Email" }),
  tpl("M05", 0, 5, { audience: "A" }),
  tpl("M06", 5, 6, { active: false }),
];

describe("templates", () => {
  it("fills what the lead record knows and leaves the rest in brackets", () => {
    const out = fillTemplate("Hi [Name], saw [company] in [city]. [specific detail]", lead());
    expect(out).toBe("Hi Ana, saw Sample Co in France. [specific detail]");
    expect(placeholders(out)).toEqual(["[specific detail]"]);
  });

  it("keeps the bracket when the lead has no value for it", () => {
    expect(fillTemplate("[company] / [city]", lead({ company: "", market: "Other" }))).toBe("[company] / [city]");
  });

  it("leaves [name] for the person when the lead is a business, not someone", () => {
    const shop = lead({ name: "Eatwell Culinary", company: "Eatwell Culinary" });
    expect(fillTemplate("Hi [name], [company] / Bonjour [prénom], [café]", shop)).toBe("Hi [name], Eatwell Culinary / Bonjour [prénom], Eatwell Culinary");
    expect(fillTemplate("Bonjour [prénom],", lead())).toBe("Bonjour Ana,");
  });

  it("splits an email subject from its body", () => {
    expect(splitSubject("Subject: Quick question\n\nHello there")).toEqual({ subject: "Quick question", body: "Hello there" });
    expect(splitSubject("Objet : commandes Café Sample\n\nBonjour")).toEqual({ subject: "commandes Café Sample", body: "Bonjour" });
    expect(splitSubject("Hello there")).toEqual({ subject: "", body: "Hello there" });
  });

  it("recognises a connection note by its step", () => {
    expect(isConnectNote({ step: "Connect note" })).toBe(true);
    expect(isConnectNote({ step: "Follow-up" })).toBe(false);
  });
});

describe("sequence", () => {
  it("keeps the lead's audience and channel, active only, in day order", () => {
    expect(sequenceFor(templates, lead()).map((t) => t.code)).toEqual(["M01", "M02", "M03"]);
  });

  it("starts with the first message, then moves on, then stops", () => {
    expect(nextTemplate(templates, lead())?.code).toBe("M01");
    expect(nextTemplate(templates, lead({ lastTemplate: "M01" }))?.code).toBe("M02");
    expect(nextTemplate(templates, lead({ lastTemplate: "M03" }))).toBeUndefined();
  });

  it("treats same-day messages as alternatives, not as the next step", () => {
    const withAlt = [...templates, tpl("M09", 0, 9, { step: "Message to existing connection" })];
    expect(nextTemplate(withAlt, lead({ lastTemplate: "M01" }))?.code).toBe("M02");
    expect(nextTemplate(withAlt, lead({ lastTemplate: "M09" }))?.code).toBe("M02");
  });

  // Partner-style audience: the LinkedIn path opens with a connect note, the
  // email path with "Message 1" on day 1, and the after-reply message (day 0)
  // is on both channels.
  const partner = [
    tpl("P1", 0, 1, { audience: "D", step: "Connect note", stage: "Open" }),
    tpl("P2", 1, 2, { audience: "D", channel: "LinkedIn / Email", step: "Message 1", stage: "Pitch" }),
    tpl("P3", 4, 3, { audience: "D", channel: "LinkedIn / Email", stage: "Nudge" }),
    tpl("P4", 0, 4, { audience: "D", channel: "LinkedIn / Email", step: "After they reply", stage: "After reply" }),
  ];

  it("opens an email lead with its opener, not with the after-reply message", () => {
    expect(nextTemplate(partner, lead({ audience: "D", channel: "Email" }))?.code).toBe("P2");
    expect(nextTemplate(partner, lead({ audience: "D", channel: "LinkedIn" }))?.code).toBe("P1");
    // still offered by hand: the after-reply message stays in the lead's list
    expect(sequenceFor(partner, lead({ audience: "D", channel: "Email" })).map((t) => t.code)).toContain("P4");
  });

  it("suggests nothing when the channel has no opener, then follows on from a hand-picked one", () => {
    const collab = [
      tpl("E1", 0, 1, { audience: "E", channel: "Instagram", stage: "Open" }),
      tpl("E2", 1, 2, { audience: "E", step: "Message 1", stage: "Pitch" }),
      tpl("E3", 4, 3, { audience: "E", channel: "Any", stage: "Nudge" }),
      tpl("E4", 0, 4, { audience: "E", channel: "Any", step: "After they reply", stage: "After reply" }),
    ];
    expect(nextTemplate(collab, lead({ audience: "E", channel: "Email" }))).toBeUndefined();
    expect(nextTemplate(collab, lead({ audience: "E", channel: "Email", lastTemplate: "E2" }))?.code).toBe("E3");
  });

  it("keeps after-reply messages for a lead who replied", () => {
    const cafe = [tpl("A1", 0, 1, { audience: "A", channel: "WhatsApp", step: "After they reply", stage: "After reply" })];
    expect(nextTemplate(cafe, lead({ audience: "A", channel: "WhatsApp", replied: true }))?.code).toBe("A1");
    expect(nextTemplate(cafe, lead({ audience: "A", channel: "WhatsApp" }))).toBeUndefined();
  });

  it("never plans an after-reply message as a cold follow-up", () => {
    const withLateReply = [...partner, tpl("P5", 2, 5, { audience: "D", channel: "Email", step: "Trial check-in", stage: "Onboard" })];
    const after = afterSend(lead({ audience: "D", channel: "Email" }), withLateReply[1], withLateReply, "2026-12-01");
    expect(after.nextFollowUp).toBe("2026-12-05"); // P3 on day 4, not P5 on day 2
  });

  it("counts the next follow-up from the first touch", () => {
    const after = afterSend(lead(), templates[0], templates, "2026-12-01");
    expect(after).toEqual({ firstTouch: "2026-12-01", lastTemplate: "M01", step: "Connect note", outcome: "Contacted", nextFollowUp: "2026-12-04" });
  });

  it("never plans a follow-up on or before the day of a late send", () => {
    const late = afterSend(lead({ firstTouch: "2026-11-01", lastTemplate: "M01", outcome: "Contacted" }), templates[1], templates, "2026-12-01");
    expect(late.nextFollowUp).toBe("2026-12-02");
  });

  it("plans nothing after the last message or once they replied", () => {
    expect(afterSend(lead({ lastTemplate: "M02" }), templates[2], templates, "2026-12-01").nextFollowUp).toBe("");
    expect(afterSend(lead({ replied: true, outcome: "Replied" }), templates[0], templates, "2026-12-01")).toMatchObject({ nextFollowUp: "", outcome: "Replied" });
  });
});

describe("sending options", () => {
  const allowed = (l: Lead) => sendOptions(l).filter((o) => o.allowed).map((o) => o.via);

  it("offers only copy without an email address", () => {
    expect(allowed(lead())).toEqual(["Copy"]);
  });

  it("keeps Resend closed for a cold lead with an email", () => {
    expect(allowed(lead({ email: "a@example.com" }))).toEqual(["Mailbox", "Copy"]);
  });

  it("opens Resend once they replied or opted in", () => {
    expect(allowed(lead({ email: "a@example.com", replied: true }))).toEqual(["Mailbox", "Resend", "Copy"]);
    expect(allowed(lead({ email: "a@example.com", optedIn: true }))).toContain("Resend");
  });

  it("blocks everything for do not contact", () => {
    expect(allowed(lead({ email: "a@example.com", replied: true, doNotContact: true }))).toEqual([]);
  });
});

describe("today and metrics", () => {
  it("lists due follow-ups oldest first and skips replied, refused and blocked leads", () => {
    const leads = [
      lead({ id: "a", nextFollowUp: "2026-12-02" }),
      lead({ id: "b", nextFollowUp: "2026-11-28" }),
      lead({ id: "c", nextFollowUp: "2026-12-03" }),
      lead({ id: "d", nextFollowUp: "2026-11-20", replied: true }),
      lead({ id: "e", nextFollowUp: "2026-11-20", doNotContact: true }),
      lead({ id: "f", nextFollowUp: "2026-11-20", outcome: "Not interested" }),
    ];
    expect(dueFollowUps(leads, "2026-12-02").map((l) => l.id)).toEqual(["b", "a"]);
  });

  it("shows a reply as waiting until its outcome moves on", () => {
    const leads = [lead({ id: "a", replied: true, outcome: "Replied" }), lead({ id: "b", replied: true, outcome: "Call booked" })];
    expect(repliesWaiting(leads).map((l) => l.id)).toEqual(["a"]);
  });

  it("counts reply rate over contacted leads, and gives none when nobody was contacted", () => {
    const leads = [
      lead({ outcome: "Contacted" }), lead({ outcome: "Replied", replied: true }),
      lead({ outcome: "Call booked", replied: true }), lead(),
    ];
    const [linkedin, email] = byChannel(leads, ["LinkedIn", "Email"]);
    expect(linkedin).toEqual({ key: "LinkedIn", leads: 4, contacted: 3, replied: 2, wins: 1, replyRate: 2 / 3 });
    expect(email.replyRate).toBeNull();
  });

  it("counts this week's sent messages from Monday", () => {
    const t = (date: string, direction: Touch["direction"] = "Sent", channel = "LinkedIn"): Touch =>
      ({ id: date, summary: "", leadId: "l1", templateId: "", channel, step: "", direction, via: "Copy", date, by: "CEO", body: "" });
    expect(weekStart("2026-12-02")).toBe("2026-11-30");
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
    expect(sentThisWeek([t("2026-11-29"), t("2026-11-30"), t("2026-12-01", "Reply"), t("2026-12-02", "Sent", "Email")], "2026-12-02"))
      .toEqual({ LinkedIn: 1, Email: 1 });
  });
});

import { LEAD_SORT_NAMES, inView, leadMatches, newestFirst, sortLeads } from "@/lib/outreach/logic";
describe("inView", () => {
  const a = lead({ id: "a" });
  const b = lead({ id: "b", archived: true });
  it("shows active leads by default and archived ones on request", () => {
    expect(inView([a, b]).map((l) => l.id)).toEqual(["a"]);
    expect(inView([a, b], "archived").map((l) => l.id)).toEqual(["b"]);
    expect(inView([a, b], "all")).toHaveLength(2);
  });
});

describe("newestFirst", () => {
  it("puts the latest added lead first, then falls back to name", () => {
    const old = lead({ id: "old", name: "Zed", addedAt: "2026-11-01T10:00:00.000Z" });
    const fresh = lead({ id: "fresh", name: "Yan", addedAt: "2026-12-02T08:00:00.000Z" });
    const same = lead({ id: "same", name: "Abe", addedAt: "2026-12-02T08:00:00.000Z" });
    expect([old, fresh, same].sort(newestFirst).map((l) => l.id)).toEqual(["same", "fresh", "old"]);
  });
});

describe("sortLeads", () => {
  const x = lead({ id: "x", name: "Bea", company: "Zeta", addedAt: "2026-12-01T00:00:00.000Z", nextFollowUp: "2026-12-09", outcome: "Replied" });
  const y = lead({ id: "y", name: "Cal", company: "Alpha", addedAt: "2026-12-02T00:00:00.000Z", nextFollowUp: "" });
  const z = lead({ id: "z", name: "Abe", company: "", addedAt: "2026-11-20T00:00:00.000Z", nextFollowUp: "2026-12-03" });
  const ids = (by?: string) => sortLeads([x, y, z], by).map((l) => l.id);
  it("defaults to newest first and ignores an unknown choice", () => {
    expect(ids()).toEqual(["y", "x", "z"]);
    expect(ids("nonsense")).toEqual(["y", "x", "z"]);
  });
  it("sorts by each choice", () => {
    expect(ids("Oldest first")).toEqual(["z", "x", "y"]);
    expect(ids("Name A–Z")).toEqual(["z", "x", "y"]);
    expect(ids("Company A–Z")).toEqual(["z", "y", "x"]);
    expect(ids("Next follow-up")).toEqual(["z", "x", "y"]);
    expect(ids("Outcome")).toEqual(["y", "z", "x"]);
  });
  it("does not change the list it is given, and lists every choice", () => {
    const list = [x, y, z];
    sortLeads(list, "Name A–Z");
    expect(list.map((l) => l.id)).toEqual(["x", "y", "z"]);
    expect(LEAD_SORT_NAMES[0]).toBe("Newest first");
  });
});

describe("leadMatches", () => {
  const l = lead({ name: "Harbour Freight", company: "Harbour Freight Co", market: "Australia", email: "ops@harbour.example.au", phone: "+61 3 8374 8200", notes: "Quote form by email", outcome: "Replied", addedVia: "Claude · checked scrape" });
  it("matches any field, in any letter case", () => {
    for (const q of ["australia", "AUSTRALIA", "prionation", "harbour", "freight co", "ops@harbour", "quote form", "replied", "claude", "scrape", "2026-12-01"]) expect(leadMatches(l, q), q).toBe(true);
  });
  it("needs every word to be found, and finds phones however they are typed", () => {
    expect(leadMatches(l, "australia freight")).toBe(true);
    expect(leadMatches(l, "australia france")).toBe(false);
    expect(leadMatches(l, "61383748200")).toBe(true);
    expect(leadMatches(l, "(03) 8374")).toBe(false);
    expect(leadMatches(l, "8374 8200")).toBe(true);
  });
  it("matches everything when empty, and the default outcome by its label", () => {
    expect(leadMatches(l, "   ")).toBe(true);
    expect(leadMatches(lead({ outcome: "" }), "not contacted")).toBe(true);
  });
});

describe("readyDraft", () => {
  const seq = [
    tpl("M06", 0, 1, { channel: "Email", stage: "Open" }),
    tpl("M07", 3, 2, { channel: "Email", stage: "Proof" }),
  ];
  const fresh = lead({ channel: "Email", email: "ana@sample.co", draft: "Subject: Sample Co orders\n\nHi Ana,", draftTemplate: "M06" });

  it("offers the draft while it is the lead's next message", () => {
    expect(readyDraft(seq, fresh)).toBe("Subject: Sample Co orders\n\nHi Ana,");
  });
  it("stops once that message was sent, without clearing it", () => {
    expect(readyDraft(seq, { ...fresh, lastTemplate: "M06" })).toBe("");
  });
  it("is never offered for a lead marked do not contact, or with no draft", () => {
    expect(readyDraft(seq, { ...fresh, doNotContact: true })).toBe("");
    expect(readyDraft(seq, { ...fresh, draft: "  " })).toBe("");
    expect(readyDraft(seq, { ...fresh, draftTemplate: "" })).toBe("");
  });
  it("is not offered when it was written from another message than the next one", () => {
    expect(readyDraft(seq, { ...fresh, draftTemplate: "M07" })).toBe("");
  });
});

describe("readyDraft with a same-day alternative", () => {
  const seq = [
    tpl("M27", 0, 1, { audience: "A", channel: "Email", stage: "Open", lang: "EN" }),
    tpl("M66", 0, 2, { audience: "A", channel: "Email", stage: "Open", lang: "FR" }),
    tpl("M28", 3, 3, { audience: "A", channel: "Email", stage: "Nudge" }),
  ];
  const fr = lead({ audience: "A", channel: "Email", email: "a@b.fr", draft: "Objet : commandes Café\n\nBonjour,", draftTemplate: "M66" });

  it("offers a draft written from the French version of the next opener", () => {
    expect(nextTemplate(seq, fr)?.code).toBe("M27");
    expect(readyDraft(seq, fr)).toBe("Objet : commandes Café\n\nBonjour,");
  });
  it("drops it once an opener was sent", () => {
    expect(readyDraft(seq, { ...fr, lastTemplate: "M66" })).toBe("");
  });
  it("does not offer a draft from a later step", () => {
    expect(readyDraft(seq, { ...fr, draftTemplate: "M28" })).toBe("");
  });
});
