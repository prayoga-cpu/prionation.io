import { createMcpHandler, getPublicOrigin, withMcpAuth } from "mcp-handler";
import { CURRENT_VERSION } from "@/lib/content/changelog";
import { SCOPE, verifyAccess } from "@/lib/outreach/oauth";
import { INSTRUCTIONS, registerOutreachTools } from "@/lib/outreach/mcp-tools";

// The Claude connection: the Outreach workspace as a remote MCP server.
// Add https://www.prionation.io/api/mcp as a custom connector in Claude; the
// person is then sent through /api/oauth/authorize to sign in and approve.
// Every request must carry an access token from that flow; without one the
// answer is 401 with a pointer to /.well-known/oauth-protected-resource.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const handler = createMcpHandler(registerOutreachTools, {
  serverInfo: { name: "prionation-outreach", version: CURRENT_VERSION },
  instructions: INSTRUCTIONS,
});

const authed = withMcpAuth(
  handler,
  async (req, bearer) => {
    if (!bearer) return undefined;
    const claims = await verifyAccess(bearer, getPublicOrigin(req));
    if (!claims) return undefined;
    return {
      token: bearer,
      clientId: claims.clientId,
      scopes: [SCOPE],
      expiresAt: claims.exp,
      extra: { role: claims.role, email: claims.email, grantId: claims.grantId },
    };
  },
  { required: true, requiredScopes: [SCOPE] },
);

export { authed as GET, authed as POST, authed as DELETE };
