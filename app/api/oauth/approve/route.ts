import { NextResponse } from "next/server";
import { getFinanceSession } from "@/lib/finance/auth/requireSession";
import { approveRequest, denyRequest } from "@/lib/outreach/oauth";
import { issuerOf } from "@/lib/outreach/oauth-http";

// Called by the approval page with the person's dashboard session. Returns the
// address Claude is waiting on; the page then sends the browser there.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const session = await getFinanceSession();
  if (!session) return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  const { id, allow } = (await req.json().catch(() => ({}))) as { id?: string; allow?: boolean };
  if (typeof id !== "string") return NextResponse.json({ error: "Missing request." }, { status: 400 });
  const issuer = issuerOf(req);
  const redirect = allow === true ? await approveRequest(id, session, issuer) : await denyRequest(id, issuer);
  if (!redirect) return NextResponse.json({ error: "This request has expired. Start again from Claude." }, { status: 410 });
  return NextResponse.json({ redirect }, { headers: { "Cache-Control": "no-store" } });
}
