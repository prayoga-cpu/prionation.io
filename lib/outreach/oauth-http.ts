import { getPublicOrigin } from "mcp-handler";

// Shared by the OAuth route handlers.
export const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, MCP-Protocol-Version",
};

export const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS, ...extra },
  });

export const preflight = () => new Response(null, { status: 204, headers: CORS });

/** The public address of this site as the client reached it (https://www.prionation.io in production). */
export const issuerOf = (req: Request) => getPublicOrigin(req);
