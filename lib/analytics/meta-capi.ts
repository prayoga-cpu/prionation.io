// Meta Conversions API: reports a lead to Meta from the server, next to the
// browser pixel. Browsers and ad blockers drop a share of pixel events; the
// server copy fills the gap so ad delivery can optimise on real enquiries.
// Meta keeps one of the two when both arrive, matching on event name and
// event id (https://developers.facebook.com/docs/marketing-api/conversions-api).
//
// Inert unless META_CAPI_ACCESS_TOKEN is set, and the caller only invokes it
// when the visitor has allowed advertising measurement (see the intake route).

import { META_PIXEL_ENABLED } from "./meta";
import { createHash } from "node:crypto";

const GRAPH_VERSION = "v27.0";

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

/** Meta's rule for emails: trimmed, lower case, then SHA-256. */
export function hashEmail(email: string): string {
  return sha256(email.trim().toLowerCase());
}

/** Meta's rule for phones: digits only with the country code, no leading
 *  zeros, then SHA-256. "+33 612345678" → hash of "33612345678". */
export function hashPhone(phone: string): string {
  return sha256(phone.replace(/\D/g, "").replace(/^0+/, ""));
}

export type MetaLead = {
  eventId: string;
  sourceUrl: string;
  email?: string;
  phone?: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
};

export function metaCapiEnabled(): boolean {
  // Same switch as the browser Pixel (lib/analytics/meta.ts).
  return META_PIXEL_ENABLED && Boolean(process.env.META_CAPI_ACCESS_TOKEN && process.env.NEXT_PUBLIC_META_PIXEL_ID);
}

/** The request body for one Lead event. Exported for the unit test. */
export function buildLeadEvent(lead: MetaLead, now: Date = new Date()) {
  const user_data: Record<string, string | string[]> = {};
  if (lead.email) user_data.em = [hashEmail(lead.email)];
  if (lead.phone) user_data.ph = [hashPhone(lead.phone)];
  if (lead.ip) user_data.client_ip_address = lead.ip;
  if (lead.userAgent) user_data.client_user_agent = lead.userAgent;
  if (lead.fbp) user_data.fbp = lead.fbp;
  if (lead.fbc) user_data.fbc = lead.fbc;
  return {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(now.getTime() / 1000),
        event_id: lead.eventId,
        action_source: "website",
        event_source_url: lead.sourceUrl,
        user_data,
      },
    ],
  };
}

/** Sends the Lead event. Never throws: tracking must not break a submission. */
export async function sendMetaLead(lead: MetaLead): Promise<void> {
  if (!metaCapiEnabled()) return;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_ACCESS_TOKEN!;
  const body: Record<string, unknown> = buildLeadEvent(lead);
  // Optional: the code from Events Manager → Test events, to watch events
  // arrive without counting them.
  if (process.env.META_CAPI_TEST_CODE) body.test_event_code = process.env.META_CAPI_TEST_CODE;
  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
    if (!res.ok) console.error("[meta-capi] rejected", res.status, (await res.text()).slice(0, 300));
  } catch (e) {
    console.error("[meta-capi] request failed", e);
  }
}
