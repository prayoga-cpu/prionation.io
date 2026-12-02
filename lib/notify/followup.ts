// Schedules the follow-up emails for a Blueprint Sprint enquiry through
// Resend's scheduled sending (up to 30 days ahead), and cancels them when the
// lead uses the stop link. The copy and the link signing live in
// ./followup-content.ts.
//
// Off unless NEXT_PUBLIC_FOLLOWUP_EMAILS=on is set, so the series only starts
// once someone has read the emails and switched it on. The variable is public
// because the form reads it too, to tell visitors the emails will come.

import { resend, FROM, REPLY_TO } from "./resend";
import {
  FOLLOWUP_DAYS,
  buildFollowups,
  followupLocale,
  unsubscribeUrl,
  type FollowupLead,
} from "./followup-content";

const DAY_MS = 86_400_000;

export function followupsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_FOLLOWUP_EMAILS === "on";
}

/** Key for signing stop links. Derived from the Resend key, which is already
 *  a server-only secret, so there is no extra variable to set or to leak. */
export function followupSecret(): string {
  return `followup-unsubscribe:${process.env.RESEND_API_KEY ?? ""}`;
}

/**
 * Schedules the series for one lead. Returns the ids of the scheduled emails.
 *
 * Emails are scheduled last-first: each stop link must name the emails that
 * come after it, and their ids only exist once Resend has accepted them.
 */
export async function scheduleFollowups(
  lead: FollowupLead & { email: string },
  locale: string | undefined,
  now: Date = new Date(),
): Promise<string[]> {
  if (!followupsEnabled() || !lead.email) return [];
  const l = followupLocale(locale);
  const secret = followupSecret();
  const count = FOLLOWUP_DAYS.length;
  let later: string[] = [];

  for (let i = count - 1; i >= 0; i--) {
    const stopUrl = unsubscribeUrl(later, l, secret);
    // Only this email's stop link matters here; the others are placeholders.
    const urls = Array.from({ length: count }, (_, k) => (k === i ? stopUrl : ""));
    const email = buildFollowups(lead, l, urls)[i];
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: lead.email,
      replyTo: REPLY_TO,
      subject: email.subject,
      html: email.html,
      text: email.text,
      scheduledAt: new Date(now.getTime() + email.day * DAY_MS).toISOString(),
      headers: {
        // One-click unsubscribe (RFC 8058): mail apps show their own button
        // and POST to this address.
        "List-Unsubscribe": `<${stopUrl}>, <mailto:${REPLY_TO}?subject=Unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    });
    if (error || !data) {
      console.error(`[followup] could not schedule email ${i + 1}`, error);
      continue;
    }
    later = [data.id, ...later];
  }
  return later;
}

/** Cancels scheduled emails. One already sent or cancelled is not an error. */
export async function cancelFollowups(ids: readonly string[]): Promise<void> {
  for (const id of ids) {
    try {
      const { error } = await resend.emails.cancel(id);
      if (error) console.warn(`[followup] cancel ${id}:`, error.message);
    } catch (e) {
      console.warn(`[followup] cancel ${id} failed`, e);
    }
  }
}
