import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import {
  FINANCE_SESSION_COOKIE,
  financeSessionCookieOptions,
  shouldRenewFinanceSession,
  signFinanceSession,
  verifyFinanceSession,
} from './lib/finance/auth/session';

const intlMiddleware = createMiddleware(routing);

// Regions that require an opt-in cookie-consent banner (GDPR/EEA + UK + CH).
// Visitors elsewhere skip the banner and analytics run by default.
const CONSENT_REQUIRED = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
  'SE', // EU
  'IS', 'LI', 'NO', // EEA
  'GB', 'CH', // UK + Switzerland
  // French overseas departments and regions have their own ISO codes but are
  // EU territory (GDPR applies); the collectivities are included as a
  // privacy-safe default.
  'RE', 'GP', 'MQ', 'GF', 'YT', 'MF', 'BL', 'PM', 'NC', 'PF', 'WF',
]);

const FINANCE_LOGIN_PATH = '/finance/login';

// The internal areas. They share one login (the emailed code on
// /finance/login) and one session cookie.
const INTERNAL_PREFIXES = ['/finance', '/outreach'];
const isInternal = (pathname: string) =>
  INTERNAL_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

// Every /finance response depends on the per-user session cookie and must
// never be cached or reused across requests. next.config.ts's headers()
// declares this too, but confirmed live that Vercel's edge overrides a
// custom Cache-Control there for Edge Middleware responses specifically —
// setting it directly on the response object here is what actually sticks.
function noStore(response: NextResponse): NextResponse {
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

// /finance lives outside app/[locale] (internal, English-only, no i18n) and
// is gated on a session cookie instead of locale negotiation — handled here,
// before next-intl ever sees the request.
async function financeGuard(request: NextRequest): Promise<NextResponse> {
  if (request.nextUrl.pathname === FINANCE_LOGIN_PATH) {
    return noStore(NextResponse.next());
  }
  const token = request.cookies.get(FINANCE_SESSION_COOKIE)?.value;
  const session = token ? await verifyFinanceSession(token) : null;
  if (!session) {
    const url = request.nextUrl.clone();
    const wanted = request.nextUrl.pathname;
    url.pathname = FINANCE_LOGIN_PATH;
    url.search = '';
    // Send the visitor back to the area they asked for after signing in.
    if (!wanted.startsWith('/finance')) url.searchParams.set('next', wanted);
    return noStore(NextResponse.redirect(url));
  }
  const response = noStore(NextResponse.next());
  // Sliding session: opening an internal page pushes the expiry back to the
  // full length, so the session ends 30 days after the last visit.
  if (token && shouldRenewFinanceSession(token)) {
    response.cookies.set(
      FINANCE_SESSION_COOKIE,
      await signFinanceSession(session),
      financeSessionCookieOptions(),
    );
  }
  return response;
}

// Wrap next-intl's middleware to also stamp a geo cookie the client reads to
// decide whether the consent banner is needed. The cookie itself is functional
// (consent-management), so it is exempt from consent. Pages stay fully static —
// no request headers are read during rendering.
export default async function proxy(request: NextRequest) {
  if (isInternal(request.nextUrl.pathname)) {
    return financeGuard(request);
  }

  const response = intlMiddleware(request);
  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase();
  // Unknown country (local dev / missing header) → required (privacy-safe).
  const required = !country || CONSENT_REQUIRED.has(country);
  response.cookies.set('pn_eu', required ? '1' : '0', {
    path: '/',
    maxAge: 60 * 60 * 24 * 180,
    sameSite: 'lax',
  });
  return response;
}

export const config = {
  // Match every pathname except api routes, Next internals, and requests for
  // files with an extension (static assets). Previously this only matched
  // '/' and already-locale-prefixed paths, so any bare unprefixed link (e.g.
  // '/ai-product-engineering-for-mid-market-companies' instead of
  // '/en/ai-product-engineering-for-mid-market-companies') skipped next-intl's
  // redirect entirely and hard-404'd — confirmed live and flagged in GSC as
  // "Not found (404)".
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
