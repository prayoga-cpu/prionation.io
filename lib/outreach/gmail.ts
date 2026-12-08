import "server-only";
import crypto from "node:crypto";
import { Redis } from "@upstash/redis";
import { buildRawEmail, classifyReply, isThreadReply, mayHaveSent, pickFrom, signerFits, signerOf, visibleText, type SendAs } from "./gmail-mime";
import { placeholders, readyDraft, splitSubject, today } from "./logic";
import { getLead, listTemplates, updateLead } from "./notion";
import { OutreachError, logReply, logSend, markDoNotContact } from "./service";
import { CLIENTS, type Lead, type Owner } from "./types";

// Sending from a person's own Gmail. Each signed-in person connects their own
// mailbox once (Google sign-in, send + read permission). They approve emails
// into a queue; a job that runs every minute (vercel.json) sends the next one,
// a minute apart per mailbox, and reads the mailbox for answers: an answer
// stops the follow-ups, a "no" marks the lead do not contact, a bounce stops
// them too. Claude never sends: the queue only holds what a person approved.
//
// The From address can be any "Send mail as" alias Gmail has verified, so a
// personal @gmail.com sends as you@prionation.io or you@epidom.fr (those
// domains only forward mail, through Cloudflare): one address per client,
// picked on Outreach › Sending.
//
// Refresh tokens are stored encrypted (AES-256-GCM, key derived from
// FINANCE_JWT_SECRET). Everything lives in Upstash Redis next to the login state.

const redis = Redis.fromEnv();

const SCOPES = ["https://www.googleapis.com/auth/gmail.send", "https://www.googleapis.com/auth/gmail.readonly"];
// The account's own name, for the From line and the signature check when Gmail has no display name set.
const PROFILE_SCOPES = ["openid", "profile"];
// One email a minute per mailbox. The job runs every minute; 50 s leaves room for a run that starts a little early.
const GAP_MS = 50_000;
const REPLY_CHECK_MS = 10 * 60_000;
const STATE_TTL = 10 * 60;
const K = {
  box: (user: string) => `outreach:gmail:box:${user.toLowerCase()}`,
  boxes: "outreach:gmail:boxes",
  state: (s: string) => `outreach:gmail:state:${s}`,
  access: (user: string) => `outreach:gmail:access:${user.toLowerCase()}`,
  lastSent: (user: string) => `outreach:gmail:last-sent:${user.toLowerCase()}`,
  checked: (user: string) => `outreach:gmail:replies-checked:${user.toLowerCase()}`,
  seen: (user: string) => `outreach:gmail:seen:${user.toLowerCase()}`,
  threads: (user: string) => `outreach:gmail:threads:${user.toLowerCase()}`,
  leadThread: (leadId: string) => `outreach:gmail:lead:${leadId}`,
  queue: "outreach:gmail:queue",
  item: (id: string) => `outreach:gmail:item:${id}`,
  paused: "outreach:gmail:paused",
  lock: "outreach:gmail:lock",
};

export const gmailConfigured = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
export const callbackUrl = (origin: string) => `${origin}/api/outreach/gmail/callback`;

// ─── tokens at rest ────────────────────────────────────────────────────────

function key(): Buffer {
  const secret = process.env.FINANCE_JWT_SECRET;
  if (!secret || secret.length < 32) throw new OutreachError("FINANCE_JWT_SECRET is missing: it also protects the Gmail connection.");
  return Buffer.from(crypto.hkdfSync("sha256", secret, "prionation", "outreach-gmail-token", 32));
}
function seal(plain: string): string {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return [iv, c.getAuthTag(), data].map((b) => b.toString("base64url")).join(".");
}
function open(sealed: string): string {
  const [iv, tag, data] = sealed.split(".").map((p) => Buffer.from(p, "base64url"));
  const d = crypto.createDecipheriv("aes-256-gcm", key(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString("utf8");
}

// ─── mailboxes ─────────────────────────────────────────────────────────────

/**
 * A connected mailbox. `user` is the dashboard login it belongs to; `sendAs`
 * the addresses Gmail lets it send from; `fromByClient` the one chosen for
 * each client's emails.
 */
export type Mailbox = {
  user: string; address: string; name: string; connectedAt: string; broken?: string;
  sendAs: SendAs[]; fromByClient: Record<string, string>;
};
type StoredBox = Mailbox & { token: string };

const strip = ({ token: _token, ...box }: StoredBox): Mailbox => ({
  ...box,
  sendAs: box.sendAs?.length ? box.sendAs : [{ email: box.address, name: box.name, isDefault: true }],
  fromByClient: box.fromByClient ?? {},
});

/** The address and name a lead's email goes out from. */
export function fromFor(box: Mailbox, client: string): SendAs {
  const s = pickFrom(box.sendAs, client, box.fromByClient[client]) ?? { email: box.address, name: box.name, isDefault: true };
  return { ...s, name: s.name || box.name };
}

type SendAsApi = { sendAs?: { sendAsEmail: string; displayName?: string; isDefault?: boolean; isPrimary?: boolean; verificationStatus?: string }[] };

/** The addresses Gmail lets this account send from: its own, and each alias whose verification is done. */
async function readSendAs(token: string, address: string): Promise<SendAs[]> {
  const res = await api<SendAsApi>(token, "settings/sendAs").catch(() => ({ sendAs: [] }) as SendAsApi);
  const list = (res.sendAs ?? [])
    .filter((s) => s.isPrimary || s.verificationStatus === "accepted")
    .map((s) => ({ email: s.sendAsEmail.toLowerCase(), name: s.displayName ?? "", isDefault: Boolean(s.isDefault) }));
  return list.length ? list : [{ email: address, name: "", isDefault: true }];
}

/** Keeps each client's chosen address while Gmail still lists it; fills the rest by domain. */
function choose(sendAs: SendAs[], before: Record<string, string>): Record<string, string> {
  return Object.fromEntries(CLIENTS.map((c) => [c, pickFrom(sendAs, c, before[c])?.email ?? ""]));
}

export async function getMailbox(user: string): Promise<Mailbox | null> {
  const b = await redis.get<StoredBox>(K.box(user));
  return b ? strip(b) : null;
}

export async function listMailboxes(): Promise<Mailbox[]> {
  const users = await redis.smembers(K.boxes);
  const boxes = await Promise.all(users.map((u) => redis.get<StoredBox>(K.box(u))));
  return boxes.filter((b): b is StoredBox => Boolean(b)).map(strip);
}

/** Starts the Google sign-in for `user`. Returns the Google URL to send them to. */
export async function startConnect(user: string, origin: string): Promise<string> {
  if (!gmailConfigured()) throw new OutreachError("Gmail is not set up yet: GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are missing.");
  const state = crypto.randomBytes(24).toString("base64url");
  const verifier = crypto.randomBytes(32).toString("base64url");
  await redis.set(K.state(state), { user: user.toLowerCase(), verifier }, { ex: STATE_TTL });
  const q = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!, redirect_uri: callbackUrl(origin), response_type: "code",
    scope: [...SCOPES, ...PROFILE_SCOPES].join(" "), access_type: "offline", prompt: "consent", include_granted_scopes: "true", state,
    code_challenge: crypto.createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${q}`;
}

/** Ends the sign-in: checks it is the same person, keeps the refresh token, returns the mailbox. */
export async function finishConnect(user: string, code: string, state: string, origin: string): Promise<Mailbox> {
  const saved = await redis.getdel<{ user: string; verifier: string }>(K.state(state));
  if (!saved || saved.user !== user.toLowerCase()) throw new OutreachError("This Google sign-in expired or was started by someone else. Try again.");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code, client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: callbackUrl(origin), grant_type: "authorization_code", code_verifier: saved.verifier,
    }),
  });
  const tok = (await res.json()) as { access_token?: string; refresh_token?: string; expires_in?: number; scope?: string; id_token?: string; error_description?: string };
  if (!res.ok || !tok.access_token) throw new OutreachError(`Google refused the sign-in: ${tok.error_description ?? res.status}.`);
  if (!tok.refresh_token) throw new OutreachError("Google sent no lasting permission. Remove the app at myaccount.google.com/permissions, then connect again.");
  const granted = (tok.scope ?? "").split(" ");
  if (!SCOPES.every((s) => granted.includes(s))) throw new OutreachError("Both permissions are needed (send, and read to spot replies). Connect again and tick both.");
  const profile = await api<{ emailAddress: string }>(tok.access_token, "profile");
  const address = profile.emailAddress.toLowerCase();
  const sendAs = await readSendAs(tok.access_token, address);
  // The id_token comes straight from Google's token endpoint over TLS: its name is read, not trusted for anything else.
  const idName = (() => { try { return String(JSON.parse(Buffer.from(tok.id_token!.split(".")[1], "base64url").toString("utf8")).name ?? ""); } catch { return ""; } })();
  const name = sendAs.find((s) => s.email === address)?.name || idName;
  const before = (await redis.get<StoredBox>(K.box(user)))?.fromByClient ?? {};
  const box: StoredBox = {
    user: user.toLowerCase(), address, name, connectedAt: new Date().toISOString(), token: seal(tok.refresh_token),
    sendAs, fromByClient: choose(sendAs, before),
  };
  await redis.set(K.box(user), box);
  await redis.sadd(K.boxes, user.toLowerCase());
  await redis.set(K.access(user), seal(tok.access_token), { ex: Math.max(60, (tok.expires_in ?? 3600) - 300) });
  return strip(box);
}

/** Removes the connection and tells Google to forget the permission. Queued emails from it stay, unsent, until it is connected again. */
export async function disconnect(user: string): Promise<void> {
  const b = await redis.get<StoredBox>(K.box(user));
  if (b) await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(open(b.token))}`, { method: "POST" }).catch(() => undefined);
  await redis.del(K.box(user), K.access(user));
  await redis.srem(K.boxes, user.toLowerCase());
}

/** Reads the "Send mail as" addresses again, after one was added or verified in Gmail's settings. */
export async function refreshAddresses(user: string): Promise<Mailbox> {
  const b = await redis.get<StoredBox>(K.box(user));
  if (!b) throw new OutreachError("Connect your Gmail first.");
  const sendAs = await readSendAs(await accessToken(user), b.address);
  const next: StoredBox = { ...(await redis.get<StoredBox>(K.box(user)) ?? b), sendAs, fromByClient: choose(sendAs, b.fromByClient ?? {}) };
  await redis.set(K.box(user), next);
  return strip(next);
}

/** Chooses the address one client's emails go out from. It must be one Gmail lists for this account. */
export async function setFromAddress(user: string, client: string, email: string): Promise<void> {
  const b = await redis.get<StoredBox>(K.box(user));
  if (!b) throw new OutreachError("Connect your Gmail first.");
  if (!(CLIENTS as readonly string[]).includes(client)) throw new OutreachError("Unknown client.");
  const box = strip(b);
  if (!box.sendAs.some((s) => s.email === email.toLowerCase())) throw new OutreachError(`${email} is not a verified "Send mail as" address of this Gmail. Add it in Gmail's settings, then press Refresh addresses.`);
  await redis.set(K.box(user), { ...b, fromByClient: { ...box.fromByClient, [client]: email.toLowerCase() } });
}

async function accessToken(user: string): Promise<string> {
  const cached = await redis.get<string>(K.access(user));
  if (cached) return open(cached);
  const b = await redis.get<StoredBox>(K.box(user));
  if (!b) throw new OutreachError("No Gmail connected for this login.");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!, refresh_token: open(b.token), grant_type: "refresh_token" }),
  });
  const tok = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !tok.access_token) {
    // invalid_grant: Google ended the permission (a test app's lasts 7 days, or it was removed).
    const broken = tok.error === "invalid_grant" ? "Google ended this connection. Connect Gmail again." : `Google refused the token (${tok.error ?? res.status}).`;
    await redis.set(K.box(user), { ...b, broken });
    throw new OutreachError(broken);
  }
  if (b.broken) await redis.set(K.box(user), { ...b, broken: undefined });
  await redis.set(K.access(user), seal(tok.access_token), { ex: Math.max(60, (tok.expires_in ?? 3600) - 300) });
  return tok.access_token;
}

async function api<T>(token: string, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/${path}`, {
    ...init, headers: { authorization: `Bearer ${token}`, "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) throw new OutreachError(`Gmail refused (${res.status}): ${(await res.text()).slice(0, 200)}`);
  return (await res.json()) as T;
}

// ─── sending ───────────────────────────────────────────────────────────────

type ThreadRef = { leadId: string; to: string; threadId: string; messageId: string; subject: string; user: string };

/**
 * Checks everything that must hold before an email goes to a lead from this
 * mailbox; throws with the reason otherwise. The same rules hold when a person
 * clicks Send and when the queue sends what they approved earlier.
 */
function assertSendable(lead: Lead, text: string, box: Mailbox) {
  if (lead.doNotContact) throw new OutreachError(`${lead.name} is marked do not contact.`);
  if (lead.archived) throw new OutreachError(`${lead.name} is archived.`);
  if (!lead.email) throw new OutreachError(`${lead.name} has no email address.`);
  if (box.broken) throw new OutreachError(box.broken);
  const { subject, body } = splitSubject(text);
  if (!subject) throw new OutreachError("The email has no subject line (start it with \"Subject:\").");
  if (!body) throw new OutreachError("The email is empty.");
  const left = placeholders(text);
  if (left.length) throw new OutreachError(`Fill ${left.join(" ")} first.`);
  const signer = signerOf(body);
  const from = fromFor(box, lead.client);
  if (!signerFits(signer, { address: from.email, name: from.name }) && !signerFits(signer, box)) throw new OutreachError(`It is signed ${signer}: send it from ${signer.split(" ")[0]}'s Gmail, not ${box.address}.`);
}

/** Sends one email to the lead from `user`'s Gmail and records it like any other send. */
export async function sendFromGmail(args: { user: string; owner: Owner; leadId: string; text: string; templateCode?: string }): Promise<Lead> {
  const box = await getMailbox(args.user);
  if (!box) throw new OutreachError("Connect your Gmail first (Outreach › Sending).");
  const lead = await getLead(args.leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  assertSendable(lead, args.text, box);
  const { subject, body } = splitSubject(args.text);
  const token = await accessToken(args.user);
  // A "Re:" follow-up goes into the thread of the first email, when that one went from this mailbox.
  const prior = isThreadReply(subject) ? await redis.get<ThreadRef>(K.leadThread(lead.id)) : null;
  const thread = prior && prior.user === box.user && prior.to === lead.email.toLowerCase() ? prior : null;
  const from = fromFor(box, lead.client);
  const raw = buildRawEmail({ from: from.email, fromName: from.name, to: lead.email, subject, body, inReplyTo: thread?.messageId });
  const sent = await api<{ id: string; threadId: string }>(token, "messages/send", { method: "POST", body: JSON.stringify(thread ? { raw, threadId: thread.threadId } : { raw }) });
  await redis.set(K.lastSent(box.user), Date.now());
  // Keep the thread, to answer in it later and to recognise the reply.
  const meta = await api<{ payload?: { headers?: { name: string; value: string }[] } }>(token, `messages/${sent.id}?format=metadata&metadataHeaders=Message-ID`).catch(() => null);
  const messageId = meta?.payload?.headers?.find((h) => h.name.toLowerCase() === "message-id")?.value ?? "";
  const ref: ThreadRef = { leadId: lead.id, to: lead.email.toLowerCase(), threadId: sent.threadId, messageId: thread?.messageId || messageId, subject, user: box.user };
  if (!thread) await redis.set(K.leadThread(lead.id), ref);
  await redis.hset(K.threads(box.user), { [sent.threadId]: ref });
  return logSend({ leadId: lead.id, templateCode: args.templateCode, body: args.text, via: "Gmail", channel: "Email", by: args.owner });
}

// ─── the queue ─────────────────────────────────────────────────────────────

export type QueueItem = {
  id: string; leadId: string; leadName: string; to: string; user: string; owner: Owner; text: string; templateCode: string;
  /** The address it was approved to go out from (the client's choice on Sending at that time). */
  from?: string;
  /** The lead's last message when approved: if it moved on since (sent by hand), the item is skipped. */
  lastTemplate: string;
  approvedAt: string; status: "queued" | "sent" | "failed" | "skipped"; note?: string; doneAt?: string;
};

/**
 * Approves the ready drafts of these leads for sending from `user`'s Gmail.
 * Only leads whose exact draft is ready (readyDraft) and that this mailbox may
 * sign for are queued; the rest come back with the reason.
 */
export async function approveReadyDrafts(user: string, owner: Owner, leads: readonly Lead[]): Promise<{ queued: number; skipped: { name: string; why: string }[] }> {
  const box = await getMailbox(user);
  if (!box) throw new OutreachError("Connect your Gmail first (Outreach › Sending).");
  const templates = await listTemplates();
  const waiting = new Set((await listQueue()).filter((i) => i.status === "queued").map((i) => i.leadId));
  const skipped: { name: string; why: string }[] = [];
  let queued = 0;
  for (const lead of leads) {
    const text = readyDraft(templates, lead);
    try {
      if (!text) throw new OutreachError("no ready draft");
      if (waiting.has(lead.id)) throw new OutreachError("already in the queue");
      if (lead.replied) throw new OutreachError("they already replied");
      assertSendable(lead, text, box);
    } catch (e) {
      skipped.push({ name: lead.name, why: e instanceof Error ? e.message : String(e) });
      continue;
    }
    const item: QueueItem = {
      id: crypto.randomUUID(), leadId: lead.id, leadName: lead.name, to: lead.email, user: box.user, owner, text, from: fromFor(box, lead.client).email,
      templateCode: lead.draftTemplate, lastTemplate: lead.lastTemplate, approvedAt: new Date().toISOString(), status: "queued",
    };
    await redis.set(K.item(item.id), item);
    await redis.rpush(K.queue, item.id);
    queued++;
  }
  return { queued, skipped };
}

export async function listQueue(): Promise<QueueItem[]> {
  const ids = await redis.lrange<string>(K.queue, 0, -1);
  if (!ids.length) return [];
  const items = await redis.mget<(QueueItem | null)[]>(...ids.map(K.item));
  return items.filter((i): i is QueueItem => Boolean(i));
}

export async function removeFromQueue(id: string): Promise<void> {
  await redis.lrem(K.queue, 0, id);
  await redis.del(K.item(id));
}

/** Drops the sent and skipped items from the list (failed ones stay to be looked at). */
export async function clearFinished(): Promise<number> {
  const done = (await listQueue()).filter((i) => i.status === "sent" || i.status === "skipped");
  for (const i of done) await removeFromQueue(i.id);
  return done.length;
}

export const isPaused = async () => Boolean(await redis.get(K.paused));
export const setPaused = async (paused: boolean) => { if (paused) await redis.set(K.paused, 1); else await redis.del(K.paused); };

async function finish(item: QueueItem, status: QueueItem["status"], note = "") {
  await redis.set(K.item(item.id), { ...item, status, note, doneAt: new Date().toISOString() });
}

/** Sends the next approved email of each mailbox that may send now: at most one per mailbox per call. */
async function sendNext(): Promise<string> {
  if (await isPaused()) return "paused";
  const out: string[] = [];
  const used = new Set<string>();
  for (const item of (await listQueue()).filter((i) => i.status === "queued")) {
    if (used.has(item.user)) continue;
    const box = await getMailbox(item.user);
    if (!box || box.broken) continue; // waits for the mailbox to be connected again
    if (!mayHaveSent(Number((await redis.get(K.lastSent(item.user))) ?? 0), Date.now(), GAP_MS)) continue;
    const lead = await getLead(item.leadId);
    const why = !lead ? "lead deleted" : lead.replied ? "they replied in the meantime" : lead.doNotContact ? "marked do not contact"
      : lead.archived ? "archived" : lead.lastTemplate !== item.lastTemplate ? "a message was sent to them in the meantime" : "";
    if (why) { await finish(item, "skipped", why); continue; }
    used.add(item.user);
    try {
      await sendFromGmail({ user: item.user, owner: item.owner, leadId: item.leadId, text: item.text, templateCode: item.templateCode });
      await finish(item, "sent");
      out.push(`sent to ${item.leadName}`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      // A connection problem leaves the email queued; anything else is a failure to look at.
      if (/connect gmail again|refused the token/i.test(msg)) { out.push(msg); continue; }
      await finish(item, "failed", msg);
      out.push(`failed for ${item.leadName}: ${msg}`);
    }
  }
  return out.join("; ") || "nothing to send";
}

// ─── replies ───────────────────────────────────────────────────────────────

type GmailPart = { mimeType?: string; body?: { data?: string }; parts?: GmailPart[]; headers?: { name: string; value: string }[] };
const header = (p: GmailPart | undefined, name: string) => p?.headers?.find((h) => h.name.toLowerCase() === name)?.value ?? "";
function plainText(p: GmailPart | undefined): string {
  if (!p) return "";
  if (p.mimeType === "text/plain" && p.body?.data) return Buffer.from(p.body.data, "base64url").toString("utf8");
  for (const c of p.parts ?? []) { const t = plainText(c); if (t) return t; }
  if (p.mimeType === "text/html" && p.body?.data) return Buffer.from(p.body.data, "base64url").toString("utf8").replace(/<[^>]+>/g, " ");
  return "";
}

async function markSeen(user: string, id: string) {
  await redis.sadd(K.seen(user), id);
  await redis.expire(K.seen(user), 90 * 86_400);
}

/**
 * Reads the mailbox for answers to emails it sent: in the same thread, or from
 * the lead's address. Each one is recorded once.
 */
export async function checkReplies(user: string, sinceMs: number): Promise<string[]> {
  const threads = (await redis.hgetall<Record<string, ThreadRef>>(K.threads(user))) ?? {};
  const refs = Object.values(threads);
  if (!refs.length) return [];
  const byAddress = new Map(refs.map((r) => [r.to, r]));
  const token = await accessToken(user);
  const since = Math.floor(Math.max(sinceMs, Date.now() - 30 * 86_400_000) / 1000);
  const list = await api<{ messages?: { id: string; threadId: string }[] }>(token, `messages?maxResults=200&q=${encodeURIComponent(`-from:me after:${since}`)}`);
  const done: string[] = [];
  for (const m of list.messages ?? []) {
    if (await redis.sismember(K.seen(user), m.id)) continue; // already handled
    // Only an email in a lead's thread, or from a lead's address, is opened: the rest of the mailbox is not read.
    let ref: ThreadRef | undefined = threads[m.threadId];
    if (!ref) {
      const meta = await api<{ payload?: GmailPart }>(token, `messages/${m.id}?format=metadata&metadataHeaders=From&metadataHeaders=X-Failed-Recipients`);
      const addr = (header(meta.payload, "from").match(/<([^>]+)>/)?.[1] ?? header(meta.payload, "from")).trim().toLowerCase();
      ref = byAddress.get(addr) ?? byAddress.get(header(meta.payload, "x-failed-recipients").trim().toLowerCase());
    }
    if (!ref) continue; // not about a lead
    try {
      const msg = await api<{ payload?: GmailPart; snippet?: string }>(token, `messages/${m.id}?format=full`);
      const from = header(msg.payload, "from");
      const lead = await getLead(ref.leadId);
      // Nothing is recorded for a lead marked do not contact.
      if (!lead || lead.doNotContact) { await markSeen(user, m.id); continue; }
      const text = visibleText(plainText(msg.payload) || msg.snippet || "");
      const kind = classifyReply(from, text);
      if (kind === "bounce") {
        await updateLead(lead.id, { nextFollowUp: "", notes: [lead.notes, `${today()}: the email to ${ref.to} bounced (${(msg.snippet ?? "").slice(0, 140)}). Follow-ups stopped.`].filter(Boolean).join("\n") });
      } else {
        await logReply(lead.id, text.slice(0, 5000) || "(reply with no text)", "System", "Email");
        if (kind === "optout") { await markDoNotContact(lead.id); await updateLead(lead.id, { outcome: "Not interested" }); }
      }
      await markSeen(user, m.id);
      done.push(`${kind}: ${lead.name}`);
    } catch (e) {
      // Left unseen, so the next check tries it again.
      done.push(`could not record an answer from ${ref.to}: ${e instanceof Error ? e.message : e}`);
    }
  }
  return done;
}

/**
 * One run of the job: reads each mailbox for answers (every 10 minutes, so an
 * answer stops the next send), then sends at most one approved email. A lock
 * keeps two runs from overlapping.
 */
export async function tick(force = false): Promise<{ replies: string[]; send: string }> {
  if (!(await redis.set(K.lock, Date.now(), { nx: true, ex: 55 }))) return { replies: [], send: "another run is in progress" };
  try {
    const replies: string[] = [];
    for (const box of await listMailboxes()) {
      if (box.broken) continue;
      const last = Number((await redis.get(K.checked(box.user))) ?? 0);
      if (!force && Date.now() - last < REPLY_CHECK_MS) continue;
      await redis.set(K.checked(box.user), Date.now());
      replies.push(...(await checkReplies(box.user, last ? last - 3_600_000 : Date.now() - 30 * 86_400_000).catch((e) => [`check failed for ${box.address}: ${e instanceof Error ? e.message : e}`])));
    }
    return { replies, send: await sendNext() };
  } finally {
    await redis.del(K.lock);
  }
}
