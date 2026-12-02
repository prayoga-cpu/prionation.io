import { OAuthError, exchangeCode, refresh } from "@/lib/outreach/oauth";
import { issuerOf, json, preflight } from "@/lib/outreach/oauth-http";

// The token endpoint: a one-time code (with its PKCE proof) or a refresh token
// in, an access token and a new refresh token out.
export const runtime = "nodejs";

export async function POST(req: Request) {
  let p: URLSearchParams;
  try {
    const type = req.headers.get("content-type") ?? "";
    p = type.includes("application/json")
      ? new URLSearchParams(Object.entries((await req.json()) as Record<string, string>).map(([k, v]) => [k, String(v)]))
      : new URLSearchParams(await req.text());
  } catch {
    return json({ error: "invalid_request", error_description: "Unreadable body" }, 400);
  }
  const get = (k: string) => p.get(k) ?? "";
  const issuer = issuerOf(req);
  try {
    const grant = get("grant_type");
    if (grant === "authorization_code") {
      return json(await exchangeCode({ code: get("code"), client_id: get("client_id"), redirect_uri: get("redirect_uri"), code_verifier: get("code_verifier"), resource: get("resource") }, issuer), 200, { Pragma: "no-cache" });
    }
    if (grant === "refresh_token") {
      return json(await refresh({ refresh_token: get("refresh_token"), client_id: get("client_id") }, issuer), 200, { Pragma: "no-cache" });
    }
    throw new OAuthError("unsupported_grant_type", "Use authorization_code or refresh_token");
  } catch (e) {
    if (e instanceof OAuthError) return json({ error: e.code, error_description: e.message }, 400);
    console.error("[oauth] token endpoint failed", e);
    return json({ error: "server_error" }, 500);
  }
}

export const OPTIONS = preflight;
