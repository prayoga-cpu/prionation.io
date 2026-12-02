import "server-only";
import crypto from "node:crypto";
import { Redis } from "@upstash/redis";
import { SignJWT, jwtVerify } from "jose";

// The small OAuth 2.1 authorization server behind the Claude connection.
//
// Claude (claude.ai, the desktop app, Claude Code) connects to /api/mcp as a
// remote MCP server. It registers itself (RFC 7591), sends the person to
// /api/oauth/authorize, and that person signs in with the same emailed code as
// the dashboard and approves. Claude then holds a one-hour access token and a
// rotating refresh token. Each person connects their own Claude account; what
// Claude does is recorded under that person's role.
//
// State lives in Upstash Redis, next to the login codes. A connection can be
// removed on /outreach/claude: its tokens stop working on the next request.

const redis = Redis.fromEnv();

const REQUEST_TTL = 15 * 60; // time to sign in and approve
const CODE_TTL = 120;
const ACCESS_TTL = 60 * 60;
const GRANT_TTL = 30 * 24 * 60 * 60; // an unused connection ends after 30 days
const CLIENT_TTL = 180 * 24 * 60 * 60;

export const SCOPE = "outreach";
export const MCP_PATH = "/api/mcp";
export const mcpUrl = (origin: string) => `${origin}${MCP_PATH}`;

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
const random = (bytes = 32) => crypto.randomBytes(bytes).toString("base64url");

// ─── clients ───────────────────────────────────────────────────────────────

export type OAuthClient = { client_id: string; client_name: string; redirect_uris: string[] };

const isLoopback = (u: URL) => u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1");

/**
 * Where an approval may be sent back to: Claude's own callback, or a program
 * on the person's own computer (Claude Code). Nothing else can register, so a
 * stranger cannot point an approval at their own site.
 */
export function redirectAllowed(uri: string): boolean {
  let u: URL;
  try { u = new URL(uri); } catch { return false; }
  if (u.hash) return false;
  if (isLoopback(u)) return true;
  return u.protocol === "https:" && (u.hostname === "claude.ai" || u.hostname === "claude.com") && u.pathname === "/api/mcp/auth_callback";
}

/** A registered address matches exactly; on the person's own computer the port may differ (RFC 8252). */
export function redirectMatches(client: OAuthClient, uri: string): boolean {
  if (!redirectAllowed(uri)) return false;
  const want = new URL(uri);
  return client.redirect_uris.some((r) => {
    if (r === uri) return true;
    const have = new URL(r);
    return isLoopback(have) && isLoopback(want) && have.hostname === want.hostname && have.pathname === want.pathname;
  });
}

export async function registerClient(name: unknown, uris: unknown): Promise<OAuthClient | null> {
  if (!Array.isArray(uris) || uris.length === 0 || uris.length > 5) return null;
  if (!uris.every((u) => typeof u === "string" && u.length < 300 && redirectAllowed(u))) return null;
  const client: OAuthClient = {
    client_id: random(18),
    client_name: (typeof name === "string" && name.trim() ? name.trim() : "Claude").slice(0, 80),
    redirect_uris: uris as string[],
  };
  await redis.set(`oauth:client:${client.client_id}`, client, { ex: CLIENT_TTL });
  return client;
}

export async function getClient(id: string): Promise<OAuthClient | null> {
  if (!id || id.length > 100) return null;
  return redis.get<OAuthClient>(`oauth:client:${id}`);
}

// ─── the approval step ─────────────────────────────────────────────────────

export type AuthRequest = {
  client_id: string; client_name: string; redirect_uri: string; state: string; code_challenge: string; resource: string;
};

export async function saveAuthRequest(r: AuthRequest): Promise<string> {
  const id = random(18);
  await redis.set(`oauth:req:${id}`, r, { ex: REQUEST_TTL });
  return id;
}

export const getAuthRequest = (id: string) =>
  /^[\w-]{10,60}$/.test(id) ? redis.get<AuthRequest>(`oauth:req:${id}`) : Promise.resolve(null);

export type Grant = { id: string; client_id: string; client_name: string; role: "ceo" | "cro"; email: string; createdAt: string; lastUsed: string };
type Code = AuthRequest & { role: "ceo" | "cro"; email: string };

/** The person approved: the request becomes a one-time code. Returns the address to send them to. */
export async function approveRequest(id: string, user: { role: "ceo" | "cro"; email: string }, issuer: string): Promise<string | null> {
  const r = await redis.getdel<AuthRequest>(`oauth:req:${id}`);
  if (!r) return null;
  const code = random();
  await redis.set(`oauth:code:${sha256(code)}`, { ...r, role: user.role, email: user.email } satisfies Code, { ex: CODE_TTL });
  return backTo(r, { code, iss: issuer });
}

export async function denyRequest(id: string, issuer: string): Promise<string | null> {
  const r = await redis.getdel<AuthRequest>(`oauth:req:${id}`);
  return r ? backTo(r, { error: "access_denied", iss: issuer }) : null;
}

export function backTo(r: Pick<AuthRequest, "redirect_uri" | "state">, params: Record<string, string>): string {
  const u = new URL(r.redirect_uri);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  if (r.state) u.searchParams.set("state", r.state);
  return u.toString();
}

// ─── tokens ────────────────────────────────────────────────────────────────

// A key of its own, derived from the session secret: an access token must
// never be accepted as a dashboard session cookie, or the other way round.
function accessKey(): Uint8Array {
  const secret = process.env.FINANCE_JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("FINANCE_JWT_SECRET must be set");
  return crypto.createHash("sha256").update(`outreach-mcp-access:${secret}`).digest();
}

export type TokenResponse = { access_token: string; token_type: "Bearer"; expires_in: number; refresh_token: string; scope: string };
export class OAuthError extends Error {
  constructor(public code: "invalid_request" | "invalid_client" | "invalid_grant" | "unsupported_grant_type", message: string) { super(message); }
}

async function issue(grant: Grant, issuer: string): Promise<TokenResponse> {
  const access_token = await new SignJWT({ role: grant.role, email: grant.email, gid: grant.id, cid: grant.client_id, scope: SCOPE })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(issuer)
    .setAudience(mcpUrl(issuer))
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TTL}s`)
    .sign(accessKey());
  const refresh_token = random();
  await redis.set(`oauth:refresh:${sha256(refresh_token)}`, { gid: grant.id, cid: grant.client_id }, { ex: GRANT_TTL });
  await redis.set(`oauth:grant:${grant.id}`, { ...grant, lastUsed: new Date().toISOString() }, { ex: GRANT_TTL });
  await redis.expire(`oauth:client:${grant.client_id}`, CLIENT_TTL);
  return { access_token, token_type: "Bearer", expires_in: ACCESS_TTL, refresh_token, scope: SCOPE };
}

export async function exchangeCode(p: { code: string; client_id: string; redirect_uri: string; code_verifier: string; resource: string }, issuer: string): Promise<TokenResponse> {
  if (!p.code || !p.code_verifier) throw new OAuthError("invalid_request", "code and code_verifier are required");
  const c = await redis.getdel<Code>(`oauth:code:${sha256(p.code)}`);
  if (!c) throw new OAuthError("invalid_grant", "The code is unknown, used or expired");
  if (c.client_id !== p.client_id) throw new OAuthError("invalid_grant", "The code belongs to another client");
  if (p.redirect_uri && p.redirect_uri !== c.redirect_uri) throw new OAuthError("invalid_grant", "redirect_uri does not match");
  if (p.resource && sameResource(p.resource, c.resource) === false) throw new OAuthError("invalid_grant", "resource does not match");
  const challenge = crypto.createHash("sha256").update(p.code_verifier).digest("base64url");
  if (challenge !== c.code_challenge) throw new OAuthError("invalid_grant", "code_verifier does not match");
  const now = new Date().toISOString();
  const grant: Grant = { id: random(12), client_id: c.client_id, client_name: c.client_name, role: c.role, email: c.email, createdAt: now, lastUsed: now };
  await redis.sadd("oauth:grants", grant.id);
  return issue(grant, issuer);
}

export async function refresh(p: { refresh_token: string; client_id: string }, issuer: string): Promise<TokenResponse> {
  if (!p.refresh_token) throw new OAuthError("invalid_request", "refresh_token is required");
  // Read and delete in one step: each refresh token works once.
  const r = await redis.getdel<{ gid: string; cid: string }>(`oauth:refresh:${sha256(p.refresh_token)}`);
  if (!r || (p.client_id && r.cid !== p.client_id)) throw new OAuthError("invalid_grant", "The refresh token is unknown, used or expired");
  const grant = await redis.get<Grant>(`oauth:grant:${r.gid}`);
  if (!grant) throw new OAuthError("invalid_grant", "This connection was removed");
  return issue(grant, issuer);
}

export const sameResource = (a: string, b: string) => a.replace(/\/$/, "") === b.replace(/\/$/, "");

export type AccessClaims = { role: "ceo" | "cro"; email: string; grantId: string; clientId: string; exp?: number };

/** Checks an access token for this server and that its connection still exists. */
export async function verifyAccess(token: string, issuer: string): Promise<AccessClaims | null> {
  try {
    const { payload } = await jwtVerify(token, accessKey(), { issuer, audience: mcpUrl(issuer) });
    if (payload.role !== "ceo" && payload.role !== "cro") return null;
    if (typeof payload.email !== "string" || typeof payload.gid !== "string" || typeof payload.cid !== "string") return null;
    if (!(await redis.exists(`oauth:grant:${payload.gid}`))) return null;
    return { role: payload.role, email: payload.email, grantId: payload.gid, clientId: payload.cid, exp: payload.exp };
  } catch {
    return null;
  }
}

// ─── the list on /outreach/claude ──────────────────────────────────────────

export async function listGrants(): Promise<Grant[]> {
  const ids = await redis.smembers("oauth:grants");
  if (ids.length === 0) return [];
  const found = await redis.mget<(Grant | null)[]>(...ids.map((id) => `oauth:grant:${id}`));
  const gone = ids.filter((_, i) => !found[i]);
  if (gone.length) await redis.srem("oauth:grants", ...gone);
  return found.filter((g): g is Grant => Boolean(g)).sort((a, b) => b.lastUsed.localeCompare(a.lastUsed));
}

export async function revokeGrant(id: string): Promise<void> {
  if (!/^[\w-]{6,40}$/.test(id)) return;
  await redis.del(`oauth:grant:${id}`);
  await redis.srem("oauth:grants", id);
}
