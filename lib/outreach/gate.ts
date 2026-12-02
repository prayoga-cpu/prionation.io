import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import type { Lead } from "./types";

// The scraping gate. A connected Claude that finds leads on the web does not
// write them into the Leads list: it submits them here, and only the ones that
// pass every check below are added (see `submit_scraped_leads`).
//
// The idea: Claude must show where each fact came from, and the server checks
// that claim against the real page instead of trusting it. A lead is accepted
// only if the page it cites (1) can be read, (2) really contains the quoted
// evidence, (3) really names the business, (4) really shows the email, phone
// and link given, and (5) is not already in the list. Anything else is
// rejected with the reason, so the person can see why and nothing unverified
// reaches the dashboard.

/** Source pages are read this many at a time, so a large submission stays inside the request time. */
const FETCH_CONCURRENCY = 8;

export type Candidate = {
  name: string;
  company: string;
  role?: string;
  client: string;
  audience: string;
  market: string;
  platform?: string;
  email?: string;
  phone?: string;
  profileUrl?: string;
  otherContact?: string;
  channel?: string;
  sourceUrl: string;
  evidence: string;
};

export type SourcePage = { html: string; text: string; finalUrl: string };
export type SourceFetcher = (url: string) => Promise<SourcePage>;

export type Verdict = {
  index: number;
  name: string;
  status: "accepted" | "rejected";
  reasons: string[];
  duplicateOf?: { id: string; name: string };
  source?: string; // the URL the page was really read from
};

// ─── small pure helpers (unit-tested) ──────────────────────────────────────

/** Lower-case, accents removed, anything but letters and digits turned into one space. */
export const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export const digits = (s: string) => s.replace(/\D/g, "");

/** The comparable end of a phone number: its last 9 digits (drops +33 / 0 / 00 prefixes). */
export const phoneKey = (s: string) => {
  const d = digits(s);
  return d.length >= 8 ? d.slice(-9) : "";
};

const PLACEHOLDER = /^(n\/?a|none|unknown|inconnu|test|tbd|todo|xxx+|-+|\?+|null|undefined)$/i;
const THROWAWAY_EMAIL = /@(example\.(com|org|net)|test\.com|mailinator\.com|yopmail\.com|guerrillamail\.com|10minutemail\.com|tempmail\.[a-z]+|sharklasers\.com|trashmail\.[a-z]+)$/i;

/** Social networks and Google pages: not readable without logging in, and their terms forbid scraping. */
const BLOCKED_SOURCE = /(^|\.)(linkedin\.com|facebook\.com|fb\.com|instagram\.com|tiktok\.com|x\.com|twitter\.com|google\.[a-z.]+|goo\.gl|bing\.com|duckduckgo\.com)$/i;

const STOPWORDS = new Set([
  "le", "la", "les", "l", "de", "du", "des", "d", "et", "the", "and", "of", "chez", "au", "aux", "un", "une",
  "cafe", "coffee", "restaurant", "bar", "bistro", "bistrot", "brasserie", "boulangerie", "pizzeria", "salon", "the",
]);

export function significantTokens(company: string): string[] {
  const all = norm(company).split(" ").filter(Boolean);
  const kept = all.filter((t) => t.length >= 3 && !STOPWORDS.has(t));
  return kept.length ? kept : all;
}

export function hostOf(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; }
}

export const urlKey = (url: string) => {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "").toLowerCase()}${u.pathname.replace(/\/+$/, "")}`;
  } catch { return ""; }
};

export function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b, c] = ip.split(".").map(Number);
    // 192.0.0.0/24 and 192.0.2.0/24 are reserved; the rest of 192.0.x.x is public (WordPress.com serves from 192.0.78.x).
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0 && (c === 0 || c === 2)) ||
      (a === 198 && (b === 18 || b === 19)) || a >= 224;
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith("::ffff:")) return isPrivateIp(v6.slice(7));
  return v6 === "::" || v6 === "::1" || /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6) || v6.startsWith("ff");
}

const safeChar = (n: number) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : " ");

export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|svg|noscript|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|h[1-6]|li|div|section|tr|br)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => safeChar(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => safeChar(Number(d)))
    .replace(/&(rsquo|lsquo|apos);/g, "'").replace(/&(rdquo|ldquo|quot);/g, '"').replace(/&(ndash|mdash);/g, "-")
    .replace(/&nbsp;/g, " ").replace(/&commat;/g, "@").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

// ─── reading the source page, safely ───────────────────────────────────────

/** A public https page only: no credentials, no odd ports, nothing that resolves to a private address. */
export async function assertPublicUrl(raw: string): Promise<URL> {
  let u: URL;
  try { u = new URL(raw); } catch { throw new Error("The source link is not a valid address."); }
  if (u.protocol !== "https:") throw new Error("The source link must be https.");
  if (u.username || u.password) throw new Error("The source link must not contain a login.");
  if (u.port && u.port !== "443") throw new Error("The source link uses an unusual port.");
  const host = u.hostname.toLowerCase();
  if (host === "localhost" || /\.(local|localhost|internal|lan|home|corp)$/.test(host) || isIP(host.replace(/^\[|\]$/g, ""))) {
    throw new Error("The source link must be a public website.");
  }
  if (BLOCKED_SOURCE.test(host)) {
    throw new Error("Social networks and Google pages cannot be read automatically. Use the business's own website or a public directory page as the source.");
  }
  const addresses = await lookup(host, { all: true }).catch(() => []);
  if (addresses.length === 0) throw new Error("The source address does not resolve.");
  if (addresses.some((a) => isPrivateIp(a.address))) throw new Error("The source link must be a public website.");
  return u;
}

const MAX_BYTES = 1_500_000;

/** Fetches the page the evidence is claimed to come from (up to 3 redirects, each re-checked). */
export const fetchSource: SourceFetcher = async (url) => {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = await assertPublicUrl(current);
    const res = await fetch(u, {
      redirect: "manual",
      headers: { "User-Agent": "prionation-outreach-gate (+https://www.prionation.io)", Accept: "text/html,application/xhtml+xml" },
      signal: AbortSignal.timeout(8000),
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      current = new URL(res.headers.get("location")!, u).toString();
      continue;
    }
    if (!res.ok) throw new Error(`The source page answered ${res.status}.`);
    const type = res.headers.get("content-type") ?? "";
    if (!/text\/html|application\/xhtml|text\/plain/i.test(type)) throw new Error("The source is not a web page.");
    const reader = res.body?.getReader();
    if (!reader) throw new Error("The source page was empty.");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (size < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      size += value.length;
    }
    void reader.cancel().catch(() => {});
    const html = new TextDecoder("utf-8", { fatal: false }).decode(Buffer.concat(chunks));
    return { html, text: htmlToText(html), finalUrl: u.toString() };
  }
  throw new Error("The source page redirected too many times.");
};

// ─── the checks ────────────────────────────────────────────────────────────

/** Why this candidate cannot be a lead, before looking at any page. */
export function staticReasons(c: Candidate): string[] {
  const out: string[] = [];
  const bad = (v: string | undefined, min = 2) => !v || v.trim().length < min || PLACEHOLDER.test(v.trim());
  if (bad(c.name)) out.push("The name is missing or a placeholder.");
  if (bad(c.company)) out.push("The company is missing or a placeholder.");
  if (!c.email && !c.phone && !c.profileUrl && !c.otherContact) out.push("There is no way to reach them: give an email, a phone, a link or another contact.");
  if (c.email && THROWAWAY_EMAIL.test(c.email)) out.push("The email is on a throwaway or example domain.");
  if (c.phone && (digits(c.phone).length < 8 || digits(c.phone).length > 15)) out.push("The phone number is not a plausible length.");
  if (c.profileUrl && !/^https:\/\//i.test(c.profileUrl)) out.push("The profile link must be https.");
  if (norm(c.evidence).length < 15) out.push("The evidence quote is too short: copy one real sentence from the source page.");
  return out;
}

/** The existing lead this candidate repeats, if any. */
export function findDuplicate(c: Candidate, leads: Pick<Lead, "id" | "name" | "company" | "email" | "phone" | "profileUrl" | "doNotContact">[]) {
  const email = c.email?.trim().toLowerCase();
  const phone = c.phone ? phoneKey(c.phone) : "";
  const link = c.profileUrl ? urlKey(c.profileUrl) : "";
  const company = norm(c.company);
  const name = norm(c.name);
  return leads.find((l) =>
    (email && l.email.toLowerCase() === email) ||
    (phone && phoneKey(l.phone) === phone) ||
    (link && l.profileUrl && urlKey(l.profileUrl) === link) ||
    (company && norm(l.company) === company && (!l.name || norm(l.name) === name || !name)) ||
    (name.length >= 4 && norm(l.name) === name && (!l.company || !company || norm(l.company) === company)),
  );
}

/** What the real page does or does not back up. */
export function sourceReasons(c: Candidate, page: SourcePage): string[] {
  const out: string[] = [];
  const text = ` ${norm(page.text)} `;
  const missing = significantTokens(c.company).filter((t) => !text.includes(` ${t} `));
  if (missing.length) out.push(`The source page does not mention "${c.company}" (not found: ${missing.join(", ")}).`);
  if (!text.includes(` ${norm(c.evidence)} `)) out.push("The evidence quote was not found on the source page. Quote it word for word.");
  const html = page.html.toLowerCase();
  if (c.email) {
    const e = c.email.trim().toLowerCase();
    if (!html.includes(e) && !page.text.toLowerCase().includes(e)) out.push(`The email ${e} does not appear on the source page.`);
  }
  if (c.phone) {
    const key = phoneKey(c.phone);
    const candidates: string[] = [...(page.text.match(/[+(\d][\d\s().\-–]{6,}\d/g) ?? []), ...(html.match(/tel:[+\d\s().\-%]+/g) ?? [])];
    const found = key !== "" && candidates.some((m) => digits(m).endsWith(key));
    if (!found) out.push(`The phone ${c.phone} does not appear on the source page.`);
  }
  if (c.profileUrl) {
    const sameSite = hostOf(c.profileUrl) === hostOf(page.finalUrl);
    if (!sameSite && !html.includes(c.profileUrl.toLowerCase().replace(/\/+$/, ""))) out.push("The profile link is neither on the source page nor on the same website.");
  }
  return out;
}

export type GateDeps = { leads: Lead[]; fetchSource?: SourceFetcher };

/**
 * Checks a batch. Nothing is written here: the caller adds the accepted ones.
 * Accepted candidates are also compared against each other, so one batch cannot
 * add the same business twice.
 */
export async function runGate(candidates: Candidate[], deps: GateDeps): Promise<Verdict[]> {
  const fetchPage = deps.fetchSource ?? fetchSource;
  const pool: Pick<Lead, "id" | "name" | "company" | "email" | "phone" | "profileUrl" | "doNotContact">[] = [...deps.leads];
  const pages = new Map<string, SourcePage | string>();
  const verdicts: Verdict[] = [];

  // Read every distinct source page up front, a few at a time, instead of one after the other.
  const urls = [...new Set(candidates.filter((c) => staticReasons(c).length === 0).map((c) => c.sourceUrl))];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(FETCH_CONCURRENCY, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      pages.set(url, await fetchPage(url).catch((e: unknown) => (e instanceof Error ? e.message : "The source page could not be read.")));
    }
  }));

  for (const [index, c] of candidates.entries()) {
    const reasons = staticReasons(c);
    const dup = findDuplicate(c, pool);
    let duplicateOf: Verdict["duplicateOf"];
    if (dup) {
      duplicateOf = { id: dup.id, name: dup.name };
      reasons.push(dup.doNotContact ? `${dup.name} is already in the list and marked do not contact.` : `Already in the list as ${dup.name}.`);
    }

    let source: string | undefined;
    if (reasons.length === 0) {
      const page = pages.get(c.sourceUrl) ?? "The source page could not be read.";
      if (typeof page === "string") reasons.push(`${page} The facts cannot be checked, so the lead was not added.`);
      else { reasons.push(...sourceReasons(c, page)); source = page.finalUrl; }
    }

    const status = reasons.length ? "rejected" : "accepted";
    if (status === "accepted") pool.push({ id: `batch-${index}`, name: c.name, company: c.company, email: c.email ?? "", phone: c.phone ?? "", profileUrl: c.profileUrl ?? "", doNotContact: false });
    verdicts.push({ index, name: c.name, status, reasons, duplicateOf, source });
  }
  return verdicts;
}
