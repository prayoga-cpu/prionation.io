import { NextResponse, type NextRequest } from "next/server";
import { getFinanceSession } from "@/lib/finance/auth/requireSession";
import { finishConnect } from "@/lib/outreach/gmail";
import { OutreachError } from "@/lib/outreach/service";

// Google sends the person back here after they allowed (or refused) access.
//
// The session cookie is SameSite=Strict, so the browser leaves it off this
// first request: it comes from accounts.google.com. The first answer is a tiny
// page that reloads this address from our own site (hop=1); that second
// request carries the cookie, and the sign-in is checked against it.
export const dynamic = "force-dynamic";

const noStore = { "cache-control": "private, no-store", "referrer-policy": "no-referrer" };

function backTo(origin: string, key: "msg" | "error", text: string) {
  const url = new URL("/outreach/sending", origin);
  url.searchParams.set(key, text);
  return NextResponse.redirect(url, { headers: noStore });
}

export async function GET(req: NextRequest) {
  const { origin, searchParams: q } = req.nextUrl;
  if (q.get("error")) return backTo(origin, "error", q.get("error") === "access_denied" ? "Gmail was not connected: access was refused on Google's page." : `Google said: ${q.get("error")}.`);
  const code = q.get("code") ?? "";
  const state = q.get("state") ?? "";
  if (!code || !state) return backTo(origin, "error", "Google sent nothing back. Try connecting again.");

  if (q.get("hop") !== "1") {
    const next = new URL(req.nextUrl.pathname, origin);
    next.searchParams.set("code", code);
    next.searchParams.set("state", state);
    next.searchParams.set("hop", "1");
    const href = next.pathname + next.search;
    const esc = href.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    return new NextResponse(
      `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${esc}"><title>Connecting Gmail…</title><p style="font-family:system-ui;padding:24px">Connecting Gmail… <a href="${esc}">Continue</a></p>`,
      { headers: { ...noStore, "content-type": "text/html; charset=utf-8" } },
    );
  }

  const session = await getFinanceSession();
  if (!session) return NextResponse.redirect(new URL("/finance/login?next=/outreach/sending", origin), { headers: noStore });
  try {
    const box = await finishConnect(session.email, code, state, origin);
    return backTo(origin, "msg", `Gmail connected: ${box.address}. Approved emails now go out from it.`);
  } catch (e) {
    if (!(e instanceof OutreachError)) console.error("[outreach] gmail callback failed", e);
    return backTo(origin, "error", e instanceof OutreachError ? e.message : "Gmail could not be connected. Nothing was saved.");
  }
}
