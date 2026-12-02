import { SCOPE } from "@/lib/outreach/oauth";
import { issuerOf, json, preflight } from "@/lib/outreach/oauth-http";

// RFC 8414: where a client registers, sends the person to approve, and
// exchanges the code.
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const issuer = issuerOf(req);
  return json({
    issuer,
    authorization_endpoint: `${issuer}/api/oauth/authorize`,
    token_endpoint: `${issuer}/api/oauth/token`,
    registration_endpoint: `${issuer}/api/oauth/register`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: [SCOPE],
    authorization_response_iss_parameter_supported: true,
  });
}

export const OPTIONS = preflight;
