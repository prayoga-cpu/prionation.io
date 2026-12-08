import { NextResponse, type NextRequest } from "next/server";
import { getFinanceSession } from "@/lib/finance/auth/requireSession";
import { startConnect } from "@/lib/outreach/gmail";
import { OutreachError } from "@/lib/outreach/service";

// Starts connecting the signed-in person's Gmail: sends them to Google's
// sign-in, which comes back to ../callback. Not under proxy.ts (it skips
// /api), so it checks the session itself.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const session = await getFinanceSession();
  const back = new URL("/outreach/sending", req.nextUrl.origin);
  if (!session) return NextResponse.redirect(new URL("/finance/login?next=/outreach/sending", req.nextUrl.origin));
  try {
    return NextResponse.redirect(await startConnect(session.email, req.nextUrl.origin));
  } catch (e) {
    if (!(e instanceof OutreachError)) console.error("[outreach] gmail connect failed", e);
    back.searchParams.set("error", e instanceof OutreachError ? e.message : "Could not start the Google sign-in.");
    return NextResponse.redirect(back);
  }
}
