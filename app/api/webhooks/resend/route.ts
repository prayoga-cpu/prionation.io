import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/notify/resend";
import { recordEmailEvent } from "@/lib/outreach/service";

// Receives Resend webhooks (Resend → Webhooks → Add endpoint, with the signing
// secret in RESEND_WEBHOOK_SECRET) and keeps the Outreach leads in step:
//
//   email.received    a lead answered by email → the reply is recorded on the
//                     lead and their follow-ups stop. Needs Resend inbound (an
//                     MX record on a subdomain) and RESEND_INBOUND_ADDRESS.
//   email.complained  a lead marked our email as spam → do not contact.
//   email.bounced     the address does not work → noted on the lead.
//
// Other events are acknowledged and ignored.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) {
    // Never accept unsigned deliveries: refuse until the secret is configured.
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const payload = await req.text();
  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      webhookSecret: secret,
      headers: {
        id: req.headers.get("svix-id") ?? "",
        timestamp: req.headers.get("svix-timestamp") ?? "",
        signature: req.headers.get("svix-signature") ?? "",
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    let done = "ignored";
    if (event.type === "email.received") {
      // The webhook carries no body; it is fetched with the email's id.
      const { data } = await resend.emails.receiving.get(event.data.email_id);
      const text = data?.text?.trim() || data?.html?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "(no text)";
      done = await recordEmailEvent({ type: "received", from: event.data.from, subject: event.data.subject, text });
    } else if (event.type === "email.complained") {
      done = await recordEmailEvent({ type: "complained", to: event.data.to[0] ?? "" });
    } else if (event.type === "email.bounced") {
      done = await recordEmailEvent({ type: "bounced", to: event.data.to[0] ?? "", detail: event.data.bounce?.type });
    }
    console.log(`[resend-webhook] ${event.type}: ${done}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    // 500 so Resend delivers it again later.
    console.error("[resend-webhook] failed", e);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
