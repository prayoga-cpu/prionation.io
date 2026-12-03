import { describe, it, expect, beforeAll } from 'vitest';
import { decodeJwt } from 'jose';
import {
  FINANCE_SESSION_RENEW_AFTER_SECONDS,
  FINANCE_SESSION_TTL_SECONDS,
  financeSessionCookieOptions,
  shouldRenewFinanceSession,
  signFinanceSession,
  verifyFinanceSession,
} from '@/lib/finance/auth/session';

beforeAll(() => {
  process.env.FINANCE_JWT_SECRET = 'a'.repeat(64); // test-only, not a real secret
});

describe('finance session sign/verify', () => {
  it('round-trips valid claims', async () => {
    const token = await signFinanceSession({ role: 'ceo', email: 'founder@prionation.io' });
    const claims = await verifyFinanceSession(token);
    expect(claims).toEqual({ role: 'ceo', email: 'founder@prionation.io' });
  });

  it('rejects a garbage token', async () => {
    expect(await verifyFinanceSession('not-a-jwt')).toBeNull();
  });

  it('rejects a token signed with a different secret', async () => {
    const token = await signFinanceSession({ role: 'cro', email: 'cro@prionation.io' });
    process.env.FINANCE_JWT_SECRET = 'b'.repeat(64);
    expect(await verifyFinanceSession(token)).toBeNull();
    process.env.FINANCE_JWT_SECRET = 'a'.repeat(64);
  });

  it('rejects a tampered token', async () => {
    const token = await signFinanceSession({ role: 'ceo', email: 'founder@prionation.io' });
    const tampered = token.slice(0, -4) + 'xxxx';
    expect(await verifyFinanceSession(tampered)).toBeNull();
  });
});

describe('finance session length and renewal', () => {
  it('lasts 30 days, in the token and in the cookie', async () => {
    expect(FINANCE_SESSION_TTL_SECONDS).toBe(30 * 24 * 60 * 60);
    const token = await signFinanceSession({ role: 'ceo', email: 'founder@prionation.io' });
    const { iat, exp } = decodeJwt(token);
    expect(exp! - iat!).toBe(FINANCE_SESSION_TTL_SECONDS);
    expect(financeSessionCookieOptions().maxAge).toBe(FINANCE_SESSION_TTL_SECONDS);
  });

  it('leaves a fresh token alone and renews an older one', async () => {
    const token = await signFinanceSession({ role: 'ceo', email: 'founder@prionation.io' });
    const iat = decodeJwt(token).iat!;
    expect(shouldRenewFinanceSession(token, iat + 10)).toBe(false);
    expect(shouldRenewFinanceSession(token, iat + FINANCE_SESSION_RENEW_AFTER_SECONDS)).toBe(true);
  });

  it('renews when the issue time cannot be read', () => {
    expect(shouldRenewFinanceSession('not-a-jwt')).toBe(true);
  });
});
