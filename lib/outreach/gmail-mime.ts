// The parts of Gmail sending that need no network: building the email Gmail
// is asked to send, reading who signed a draft, and sorting what came back.
// Kept free of server-only imports so the tests can run them.

const CRLF = "\r\n";

/** RFC 2047 encoded-word for a header value that is not plain ASCII. */
export function encodeHeader(value: string): string {
  const clean = value.replace(/[\r\n]+/g, " ").trim();
  return /^[\x20-\x7e]*$/.test(clean) ? clean : `=?UTF-8?B?${Buffer.from(clean, "utf8").toString("base64")}?=`;
}

/** "Name <address>" with the name encoded when needed; the bare address when there is no name. */
export function mailbox(address: string, name = ""): string {
  const n = name.replace(/["\r\n<>]/g, "").trim();
  return n ? `${/^[\x20-\x7e]*$/.test(n) ? `"${n}"` : encodeHeader(n)} <${address}>` : address;
}

const base64url = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const wrap76 = (b64: string) => b64.replace(/.{1,76}/g, (line) => line + CRLF).trimEnd();

export type OutgoingEmail = {
  from: string;
  fromName?: string;
  to: string;
  subject: string;
  body: string;
  /** Message-ID of the email this one answers, so mail apps keep the thread. */
  inReplyTo?: string;
};

/** The whole email as Gmail's API wants it: RFC 2822, base64url. Plain text, UTF-8. */
export function buildRawEmail(e: OutgoingEmail): string {
  const headers = [
    `From: ${mailbox(e.from, e.fromName)}`,
    `To: ${e.to.trim()}`,
    `Subject: ${encodeHeader(e.subject)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
  ];
  if (e.inReplyTo) headers.push(`In-Reply-To: ${e.inReplyTo}`, `References: ${e.inReplyTo}`);
  const body = e.body.replace(/\r?\n/g, CRLF);
  return base64url(headers.join(CRLF) + CRLF + CRLF + wrap76(Buffer.from(body, "utf8").toString("base64")));
}

/** A follow-up written as an answer in the same thread ("Re: …" subject). */
export const isThreadReply = (subject: string) => /^re\s*:/i.test(subject.trim());

/**
 * The name the draft is signed with: the first line of its last paragraph
 * ("Darwin Prayoga", "Evan Cao", "Darwin"). "" when the text has no signature.
 */
export function signerOf(text: string): string {
  const blocks = text.trim().split(/\n\s*\n/);
  const last = blocks[blocks.length - 1]?.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];
  const first = last[0] ?? "";
  // A signature block starts with a name and goes on with a role or a contact line.
  const looksSigned = last.length >= 2 && /^[\p{Lu}][\p{L}'’-]+(?: [\p{Lu}][\p{L}'’-]+){0,2}$/u.test(first);
  return looksSigned ? first : "";
}

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/**
 * Whether a mailbox may send a draft signed `signer`: the signer's first name
 * appears in the mailbox's display name or address. A draft Evan signs is not
 * sent from Darwin's mailbox. An unsigned draft can go from any mailbox.
 */
export function signerFits(signer: string, box: { address: string; name?: string }): boolean {
  const first = fold(signer.split(/\s+/)[0] ?? "");
  if (!first) return true;
  return fold(box.name ?? "").split(/[^a-z0-9]+/).includes(first) || fold(box.address.split("@")[0]).includes(first);
}

/** An address Gmail may send from: the account itself, or a "Send mail as" alias Gmail has verified. */
export type SendAs = { email: string; name: string; isDefault: boolean };

const firstLabel = (email: string) => fold(email.split("@")[1] ?? "").split(".")[0] ?? "";

/**
 * The address a client's emails go out from: the person's choice while Gmail
 * still lists it, else an alias on the client's own domain (Epidom →
 * …@epidom.fr, PRIONATION → …@prionation.io), else Gmail's default address.
 */
export function pickFrom(sendAs: readonly SendAs[], client: string, chosen = ""): SendAs | undefined {
  const mine = sendAs.find((s) => s.email === chosen.toLowerCase());
  if (mine) return mine;
  const c = fold(client).replace(/[^a-z0-9]/g, "");
  return (c ? sendAs.find((s) => firstLabel(s.email) === c) : undefined) ?? sendAs.find((s) => s.isDefault) ?? sendAs[0];
}

/** The new part of an answer: the text before the quoted earlier email. */
export function visibleText(text: string): string {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const cut = lines.findIndex((l) =>
    /^>/.test(l.trim()) ||
    /^On .+wrote:\s*$/i.test(l.trim()) ||
    /^Le .+a écrit\s*:\s*$/i.test(l.trim()) ||
    /^-{2,}\s*(Original Message|Message d'origine)/i.test(l.trim()) ||
    /^From: .+/i.test(l.trim()));
  return (cut === -1 ? lines : lines.slice(0, cut)).join("\n").trim();
}

export type ReplyKind = "bounce" | "optout" | "reply";

/**
 * What an incoming email in a tracked thread means. A bounce comes from the
 * mail system; "no" (the opt-out every cold email offers) or a stop request
 * means never write again; anything else is an answer for a person to read.
 */
export function classifyReply(from: string, text: string): ReplyKind {
  if (/mailer-daemon|postmaster|mail delivery (subsystem|system)/i.test(from)) return "bounce";
  const said = fold(visibleText(text)).replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  const optout = /^(no|non|nope|nein|tidak|stop|unsubscribe|remove me|pas interesse|not interested|please remove|retirez moi|desabonner)( thanks?| thank you| merci| terima kasih)?$/;
  if (optout.test(said) || /^(unsubscribe|stop|remove me|desinscri|desabonn)/.test(said)) return "optout";
  return "reply";
}

/** True when a mailbox may send again: at least `gapMs` since its last send. */
export const mayHaveSent = (lastSentAt: number, now: number, gapMs: number) => !lastSentAt || now - lastSentAt >= gapMs;
