import { NextResponse, type NextRequest } from "next/server";
import { gmailConfigured, tick } from "@/lib/outreach/gmail";

// The job vercel.json runs every minute: reads connected mailboxes for answers
// and sends the next approved email (lib/outreach/gmail.ts). Vercel calls it
// with "Authorization: Bearer $CRON_SECRET"; without that secret set, the job
// refuses every call.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!gmailConfigured()) return NextResponse.json({ skipped: "Gmail is not set up (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET)." });
  try {
    return NextResponse.json(await tick());
  } catch (e) {
    console.error("[outreach] gmail tick failed", e);
    return NextResponse.json({ error: "tick failed" }, { status: 500 });
  }
}
