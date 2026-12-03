import "server-only";
import { SignJWT, decodeJwt, jwtVerify } from "jose";
import type { FinanceRole } from "./otp";

export type FinanceSessionClaims = {
  role: FinanceRole;
  email: string;
};

export const FINANCE_SESSION_COOKIE = "pn_fin_session";
// Sliding session: it lasts 30 days from the last time an internal page was
// opened. proxy.ts re-issues the cookie on page requests (see
// shouldRenewFinanceSession), so 30 days without a visit signs the user out.
export const FINANCE_SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;
// A token younger than this is left alone, so a burst of page loads does not
// sign a new one every time.
export const FINANCE_SESSION_RENEW_AFTER_SECONDS = 60 * 5;

// One definition of the cookie, shared by sign-in and renewal.
export function financeSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    // Plan calls for Path=/finance, but /api/finance/* routes (refresh,
    // acknowledge) and /outreach need this cookie too and don't share that
    // prefix, so this uses "/" instead.
    path: "/",
    maxAge: FINANCE_SESSION_TTL_SECONDS,
  };
}

function secretKey(): Uint8Array {
  const secret = process.env.FINANCE_JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "FINANCE_JWT_SECRET must be set to 32+ chars (`openssl rand -hex 32`)",
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signFinanceSession(
  claims: FinanceSessionClaims,
): Promise<string> {
  return new SignJWT({ role: claims.role, email: claims.email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${FINANCE_SESSION_TTL_SECONDS}s`)
    .sign(secretKey());
}

// Usable from both Edge middleware and Node route handlers — jose runs in
// both. Never throws: any malformed/expired/tampered token just yields null.
export async function verifyFinanceSession(
  token: string,
): Promise<FinanceSessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey());
    if (payload.role !== "ceo" && payload.role !== "cro") return null;
    if (typeof payload.email !== "string") return null;
    return { role: payload.role, email: payload.email };
  } catch {
    return null;
  }
}

// True when a (valid) token is old enough to be replaced with a fresh one.
// A token with no readable issue time is renewed.
export function shouldRenewFinanceSession(
  token: string,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): boolean {
  try {
    const iat = decodeJwt(token).iat;
    if (typeof iat !== "number") return true;
    return nowSeconds - iat >= FINANCE_SESSION_RENEW_AFTER_SECONDS;
  } catch {
    return true;
  }
}
