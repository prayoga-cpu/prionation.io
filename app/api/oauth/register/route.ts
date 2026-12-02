import { registerClient } from "@/lib/outreach/oauth";
import { json, preflight } from "@/lib/outreach/oauth-http";

// RFC 7591 dynamic client registration. Open by design (Claude registers
// itself), but only Claude's own callback and addresses on the person's own
// computer are accepted, so registering gives a stranger nothing.
export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "invalid_client_metadata", error_description: "Body must be JSON" }, 400); }
  const client = await registerClient(body.client_name, body.redirect_uris);
  if (!client) {
    return json({ error: "invalid_redirect_uri", error_description: "redirect_uris must be Claude's callback or a loopback address" }, 400);
  }
  return json({
    ...client,
    client_id_issued_at: Math.floor(Date.now() / 1000),
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: "none",
  }, 201);
}

export const OPTIONS = preflight;
