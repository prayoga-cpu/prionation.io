// Pure rules of the outreach workspace: what a template says for a given lead,
// which message comes next and when, which sending options a lead allows, and
// the numbers on the metrics page. No Notion, no env: unit-tested in
// tests/outreach/logic.test.ts.

import { WIN_OUTCOMES, type Lead, type Template, type Touch } from "./types";

const DAY_MS = 86_400_000;

export const today = (now: Date = new Date()) => now.toISOString().slice(0, 10);

export function addDays(isoDate: string, days: number): string {
  return new Date(new Date(`${isoDate}T00:00:00Z`).getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

// ─── templates ─────────────────────────────────────────────────────────────

/** "[name]" style placeholders still left in a message. */
export function placeholders(message: string): string[] {
  return [...new Set(message.match(/\[[^\]\n]{1,60}\]/g) ?? [])];
}

/**
 * Fills the placeholders the lead's record can answer and leaves the rest in
 * brackets, so whoever sends it sees what still needs a real detail.
 */
export function fillTemplate(message: string, lead: Pick<Lead, "name" | "company" | "market" | "detail">): string {
  // A lead found as a business carries the business as its name: there is no
  // first name to use, so [name] stays for the person to fill.
  const isBusiness = !lead.name.trim() || lead.name.trim().toLowerCase() === lead.company.trim().toLowerCase();
  const first = isBusiness ? "" : (lead.name.trim().split(/\s+/)[0] ?? "");
  const known: Record<string, string> = {
    "[name]": first,
    "[prénom]": first,
    "[company]": lead.company,
    "[group]": lead.company,
    "[venue]": lead.company,
    "[café]": lead.company,
    "[café name]": lead.company,
    "[city]": lead.market === "Other" ? "" : lead.market,
  };
  return message.replace(/\[[^\]\n]{1,60}\]/g, (token) => known[token.toLowerCase()] || token);
}

/** Email templates start with "Subject: …" (French ones "Objet : …") then a blank line. */
export function splitSubject(message: string): { subject: string; body: string } {
  const m = message.match(/^(?:Subject|Objet)\s*:\s*(.+)\n+([\s\S]*)$/);
  return m ? { subject: m[1].trim(), body: m[2].trim() } : { subject: "", body: message.trim() };
}

/** LinkedIn cuts a connection note at 200 characters. */
export const CONNECT_NOTE_LIMIT = 200;
export const isConnectNote = (t: Pick<Template, "step">) => /^connect note/i.test(t.step);

const channelMatches = (templateChannel: string, leadChannel: string) =>
  templateChannel === "Any" ||
  templateChannel.split("/").some((c) => c.trim().toLowerCase().startsWith(leadChannel.toLowerCase()));

/**
 * The messages meant for this lead, in sending order: same audience, a channel
 * that fits, active, sorted by day then by their order in the list.
 */
export function sequenceFor(templates: readonly Template[], lead: Pick<Lead, "audience" | "channel">): Template[] {
  return templates
    .filter((t) => t.active && t.audience === lead.audience && (!lead.channel || channelMatches(t.channel, lead.channel)))
    .sort((a, b) => a.day - b.day || a.order - b.order);
}

/** Stages written for someone who has already answered (see STAGES in ./types). */
const AFTER_REPLY_STAGES: ReadonlySet<string> = new Set(["After reply", "Close", "Onboard"]);
/** Stages a first message can be; "" keeps messages nobody staged usable as before. */
const OPENING_STAGES: ReadonlySet<string> = new Set(["", "Warm-up", "Open", "Pitch"]);
export const isAfterReply = (t: Pick<Template, "stage">) => AFTER_REPLY_STAGES.has(t.stage);

/**
 * The message to send after the last one ("" = nothing sent yet): the first
 * one planned for a later day. Messages on the same day are alternatives (a
 * French connect note, a note for an existing connection), not a next step.
 *
 * Until the lead replies, messages written for after a reply are left out and
 * the first message must be an opener: an audience with no opener on the
 * lead's channel gets no suggestion rather than a follow-up or a reply sent
 * cold. Every message stays in sequenceFor, so it can still be picked by hand.
 */
export function nextTemplate(
  templates: readonly Template[],
  lead: Pick<Lead, "audience" | "channel" | "lastTemplate" | "replied">,
): Template | undefined {
  const seq = sequenceFor(templates, lead).filter((t) => lead.replied || !isAfterReply(t));
  const last = lead.lastTemplate ? templates.find((t) => t.code === lead.lastTemplate) : undefined;
  if (!last) return lead.replied ? seq[0] : seq.find((t) => OPENING_STAGES.has(t.stage));
  return seq.find((t) => t.day > last.day);
}

/**
 * The draft written ahead of time for this lead, while it is still the right
 * message: written from the lead's next message or one of its same-day
 * alternatives (the French version of an opener), and the lead can be written
 * to. "" otherwise, so a draft stops being offered once it was sent (the next
 * message moves on) without anyone clearing it.
 */
export function readyDraft(
  templates: readonly Template[],
  lead: Pick<Lead, "audience" | "channel" | "lastTemplate" | "replied" | "doNotContact" | "draft" | "draftTemplate">,
): string {
  if (lead.doNotContact || !lead.draft.trim() || !lead.draftTemplate) return "";
  const next = nextTemplate(templates, lead);
  if (!next) return "";
  if (next.code === lead.draftTemplate) return lead.draft;
  const alt = sequenceFor(templates, lead).find((t) => t.code === lead.draftTemplate);
  const sameStep = alt && alt.day === next.day && (lead.replied || !isAfterReply(alt));
  return sameStep ? lead.draft : "";
}

/**
 * The lead's fields after a message was sent with `template` on `date`.
 * The next follow-up is counted from the first touch, as in the playbook, but
 * never lands on or before the day of this send.
 */
export function afterSend(
  lead: Lead,
  template: Template | undefined,
  templates: readonly Template[],
  date: string,
): Pick<Lead, "firstTouch" | "lastTemplate" | "step" | "outcome" | "nextFollowUp"> {
  const firstTouch = lead.firstTouch || date;
  const lastTemplate = template?.code ?? lead.lastTemplate;
  const next = template ? nextTemplate(templates, { ...lead, lastTemplate }) : undefined;
  let nextFollowUp = "";
  if (next && !lead.replied) {
    const planned = addDays(firstTouch, next.day);
    nextFollowUp = planned > date ? planned : addDays(date, 1);
  }
  return {
    firstTouch,
    lastTemplate,
    step: template?.step ?? lead.step,
    outcome: lead.outcome === "Not contacted" || !lead.outcome ? "Contacted" : lead.outcome,
    nextFollowUp,
  };
}

// ─── sending options ───────────────────────────────────────────────────────

export type SendOption = { via: "Mailbox" | "Resend" | "Copy"; allowed: boolean; reason: string };

/**
 * Which ways of sending this lead allows.
 *
 * Resend's acceptable-use policy forbids unsolicited email ("including cold
 * outreach"), and the same account sends the site's forms and login codes. So
 * Resend is offered only for someone who wrote to us first or opted in.
 */
export function sendOptions(lead: Pick<Lead, "email" | "replied" | "optedIn" | "doNotContact">): SendOption[] {
  if (lead.doNotContact) {
    const reason = "Marked do not contact.";
    return [
      { via: "Mailbox", allowed: false, reason },
      { via: "Resend", allowed: false, reason },
      { via: "Copy", allowed: false, reason },
    ];
  }
  const hasEmail = Boolean(lead.email);
  return [
    { via: "Mailbox", allowed: hasEmail, reason: hasEmail ? "Opens your own mail app." : "No email address on this lead." },
    {
      via: "Resend",
      allowed: hasEmail && (lead.replied || lead.optedIn),
      reason: !hasEmail
        ? "No email address on this lead."
        : lead.replied || lead.optedIn
          ? "Sent from the site's address."
          : "Only after they replied or opted in: Resend forbids cold email.",
    },
    { via: "Copy", allowed: true, reason: "Copy the text and send it by hand." },
  ];
}

// ─── archived leads ────────────────────────────────────────────────────────

export type LeadView = "active" | "archived" | "all";

/** The leads of one view. Everything outside the Leads page sees "active" only. */
export const inView = (leads: readonly Lead[], view: LeadView = "active"): Lead[] =>
  leads.filter((l) => (view === "all" ? true : view === "archived" ? l.archived : !l.archived));

const byName = (a: Lead, b: Lead) => a.name.localeCompare(b.name);

/** The words a lead can be found by: every text field of the record, plus the phone as bare digits. */
const searchText = (l: Lead): string =>
  [l.name, l.role, l.company, l.client, l.audience, l.market, l.platform, l.addedVia, l.email, l.phone, l.phone.replace(/\D/g, ""), l.otherContact,
    l.detail, l.channel, l.lastTemplate, l.step, l.outcome || "Not contacted", l.doNotContact ? "do not contact" : "", l.replied ? "replied" : "",
    l.optedIn ? "opted in" : "", l.owner, l.notes, l.profileUrl, l.nextFollowUp, l.firstTouch, l.addedAt.slice(0, 10)]
    .join(" ").toLowerCase();

/** True when every word typed is found somewhere in the lead ("france logistics", "+61 3", "reply"). Empty matches all. */
export function leadMatches(l: Lead, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = searchText(l);
  return words.every((w) => text.includes(w) || (/^[\d+()-]{3,}$/.test(w) && text.includes(w.replace(/\D/g, ""))));
}

/** Newest first by the day the lead was added; ties and rows without a date fall back to name. */
export const newestFirst = (a: Lead, b: Lead): number => (b.addedAt || "").localeCompare(a.addedAt || "") || byName(a, b);

/** The sort choices of the Leads table. The first one is the default. */
export const LEAD_SORTS = {
  "Newest first": newestFirst,
  "Oldest first": (a: Lead, b: Lead) => (a.addedAt || "9").localeCompare(b.addedAt || "9") || byName(a, b),
  "Name A–Z": byName,
  "Company A–Z": (a: Lead, b: Lead) => (a.company || a.name).localeCompare(b.company || b.name) || byName(a, b),
  // Leads without a follow-up date go last.
  "Next follow-up": (a: Lead, b: Lead) => (a.nextFollowUp || "9999").localeCompare(b.nextFollowUp || "9999") || newestFirst(a, b),
  "Outcome": (a: Lead, b: Lead) => (a.outcome || "Not contacted").localeCompare(b.outcome || "Not contacted") || newestFirst(a, b),
} satisfies Record<string, (a: Lead, b: Lead) => number>;
export type LeadSort = keyof typeof LEAD_SORTS;
export const LEAD_SORT_NAMES = Object.keys(LEAD_SORTS) as LeadSort[];
export const sortLeads = (leads: readonly Lead[], by?: string): Lead[] =>
  [...leads].sort(LEAD_SORTS[(by && by in LEAD_SORTS ? by : "Newest first") as LeadSort]);

// ─── today and metrics ─────────────────────────────────────────────────────

export function dueFollowUps(leads: readonly Lead[], on: string = today()): Lead[] {
  return leads
    .filter((l) => l.nextFollowUp && l.nextFollowUp <= on && !l.replied && !l.doNotContact && l.outcome !== "Not interested")
    .sort((a, b) => a.nextFollowUp.localeCompare(b.nextFollowUp));
}

export function repliesWaiting(leads: readonly Lead[]): Lead[] {
  return leads.filter((l) => l.replied && l.outcome === "Replied" && !l.doNotContact);
}

export type Row = { key: string; leads: number; contacted: number; replied: number; wins: number; replyRate: number | null };

function tally(leads: readonly Lead[], keyOf: (l: Lead) => string, keys: readonly string[]): Row[] {
  return keys.map((key) => {
    const mine = leads.filter((l) => keyOf(l) === key);
    const contacted = mine.filter((l) => l.outcome && l.outcome !== "Not contacted").length;
    const replied = mine.filter((l) => l.replied).length;
    return {
      key,
      leads: mine.length,
      contacted,
      replied,
      wins: mine.filter((l) => WIN_OUTCOMES.includes(l.outcome)).length,
      replyRate: contacted === 0 ? null : replied / contacted,
    };
  });
}

export const byChannel = (leads: readonly Lead[], channels: readonly string[]) => tally(leads, (l) => l.channel, channels);
export const byAudience = (leads: readonly Lead[], audiences: readonly string[]) => tally(leads, (l) => l.audience, audiences);
export const byClient = (leads: readonly Lead[], clients: readonly string[]) => tally(leads, (l) => l.client, clients);

/** Monday of the week `isoDate` falls in (UTC). */
export function weekStart(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  const back = (d.getUTCDay() + 6) % 7;
  return addDays(isoDate, -back);
}

/** Messages sent this week, per channel. */
export function sentThisWeek(touches: readonly Touch[], on: string = today()): Record<string, number> {
  const from = weekStart(on);
  const out: Record<string, number> = {};
  for (const t of touches) {
    if (t.direction !== "Sent" || !t.date || t.date < from || t.date > on) continue;
    out[t.channel] = (out[t.channel] ?? 0) + 1;
  }
  return out;
}
