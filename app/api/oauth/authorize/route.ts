import { SCOPE, backTo, getClient, mcpUrl, redirectMatches, sameResource, saveAuthRequest } from "@/lib/outreach/oauth";
import { issuerOf } from "@/lib/outreach/oauth-http";

// Where Claude sends the person to approve the connection. Nothing is decided
// here: the request is checked, kept for 15 minutes, and the person goes on to
// /outreach/connect/<id>, which sits behind the dashboard login.
export const runtime = "nodejs";

const plain = (text: string, status: number) =>
  new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const issuer = issuerOf(req);
  const client = await getClient(q.get("client_id") ?? "");
  const redirect_uri = q.get("redirect_uri") ?? "";
  // Without a known client and a matching address there is nowhere safe to
  // send an error, so it is shown here.
  if (!client) return plain("Unknown client. Remove the connector in Claude and add it again.", 400);
  if (!redirectMatches(client, redirect_uri)) return plain("This redirect address is not registered for the client.", 400);

  const state = q.get("state") ?? "";
  const fail = (error: string, description: string) =>
    Response.redirect(backTo({ redirect_uri, state }, { error, error_description: description, iss: issuer }), 302);

  if (q.get("response_type") !== "code") return fail("unsupported_response_type", "Only response_type=code is supported");
  const code_challenge = q.get("code_challenge") ?? "";
  if (!/^[\w-]{43,128}$/.test(code_challenge) || q.get("code_challenge_method") !== "S256") {
    return fail("invalid_request", "PKCE with S256 is required");
  }
  const resource = q.get("resource") ?? mcpUrl(issuer);
  if (!sameResource(resource, mcpUrl(issuer))) return fail("invalid_target", "Unknown resource");
  const scope = q.get("scope");
  if (scope && !scope.split(/\s+/).every((s) => s === SCOPE)) return fail("invalid_scope", `Only the ${SCOPE} scope exists`);

  const id = await saveAuthRequest({ client_id: client.client_id, client_name: client.client_name, redirect_uri, state, code_challenge, resource });
  const next = `/outreach/connect/${id}`;
  // A page, not a redirect: the session cookie is SameSite=Strict, so the
  // browser would leave it out of a redirect that started on claude.ai and the
  // person would be asked to sign in again. A page of ours that moves on by
  // itself counts as our own navigation.
  return new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="robots" content="noindex"/><meta http-equiv="refresh" content="0;url=${next}"/><title>Connect Claude · PRIONATION.io</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#08090d;color:#babbbe;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}a{color:#8b95ff}</style></head><body><p>Opening the approval page. <a href="${next}">Continue</a></p></body></html>`,
    { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } },
  );
}
