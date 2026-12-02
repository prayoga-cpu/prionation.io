import { generateProtectedResourceMetadata } from "mcp-handler";
import { SCOPE, mcpUrl } from "@/lib/outreach/oauth";
import { issuerOf, json, preflight } from "@/lib/outreach/oauth-http";

// RFC 9728: tells a client that /api/mcp is protected and which server signs
// people in. Served at the bare address and with the resource path appended,
// since clients ask for either.
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const issuer = issuerOf(req);
  return json(
    generateProtectedResourceMetadata({
      authServerUrls: [issuer],
      resourceUrl: mcpUrl(issuer),
      additionalMetadata: { scopes_supported: [SCOPE], bearer_methods_supported: ["header"], resource_name: "PRIONATION Outreach" },
    }),
  );
}

export const OPTIONS = preflight;
