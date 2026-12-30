import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small, Tailwind-purged) stylesheet into the HTML so the first
    // paint does not wait on a separate render-blocking CSS request
    // (PageSpeed "render-blocking requests" / "network dependency tree").
    inlineCss: true,
  },
  images: {
    // Serve AVIF/WebP automatically to supporting browsers (smaller LCP assets).
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Old case-study slug (the brand was renamed Expeditop on 2026-11-20) and
    // the short /work/* links used on LinkedIn. Permanent (308), with and
    // without a locale prefix; next-intl adds the locale to the bare ones.
    const L = ":locale(en|fr|id)";
    return [
      { source: `/${L}/showcases/expeditoo`, destination: "/:locale/showcases/expeditop", permanent: true },
      { source: "/showcases/expeditoo", destination: "/en/showcases/expeditop", permanent: true },
      { source: `/${L}/work/:slug(epidom|expeditop)`, destination: "/:locale/showcases/:slug", permanent: true },
      { source: "/work/:slug(epidom|expeditop)", destination: "/en/showcases/:slug", permanent: true },
      { source: `/${L}/work`, destination: "/:locale/showcases", permanent: true },
      { source: "/work", destination: "/en/showcases", permanent: true },
      // ACTE was cancelled on 2026-12-07 and its case study removed; old links
      // land on the showcases index.
      { source: `/${L}/showcases/acte`, destination: "/:locale/showcases", permanent: true },
      { source: "/showcases/acte", destination: "/en/showcases", permanent: true },
      // Guides rewritten on 2026-12-02 for owners replacing spreadsheets; each
      // old AI-consulting slug points at the guide that answers the same question.
      ...Object.entries({
        "ai-consulting-cost-mid-market-companies": "custom-operations-system-cost",
        "scoping-ai-build-engagement": "scope-system-to-replace-spreadsheets",
        "fixed-price-vs-hourly-ai-consulting": "fixed-price-vs-hourly-custom-software",
      }).flatMap(([from, to]) => [
        { source: `/${L}/guides/${from}`, destination: `/:locale/guides/${to}`, permanent: true },
        { source: `/guides/${from}`, destination: `/en/guides/${to}`, permanent: true },
      ]),
      // The methodology section was retired the same day. Its pages described
      // how we work, which the Blueprint Sprint page now covers.
      { source: `/${L}/methodology/:path*`, destination: "/:locale/blueprint-sprint", permanent: true },
      { source: "/methodology/:path*", destination: "/en/blueprint-sprint", permanent: true },
      // Content URLs without a locale went through next-intl's temporary (307)
      // locale redirect, so Google kept them as separate URLs (60 impressions
      // on /guides/replace-excel-with-web-app by 2026-12-24). They point
      // permanently at the English page, the same page x-default names. Kept
      // last so the specific redirects above win.
      { source: "/:section(guides|showcases|frameworks|intelligence|systems)/:slug", destination: "/en/:section/:slug", permanent: true },
      // Not "/templates/<file>.xlsx": those are the downloads themselves.
      { source: "/templates/:slug([a-z0-9-]+)", destination: "/en/templates/:slug", permanent: true },
      { source: "/:section(guides|showcases|frameworks|intelligence|systems|templates)", destination: "/en/:section", permanent: true },
    ];
  },
  async headers() {
    // Next.js dev mode (Turbopack/webpack HMR, React's dev-mode callstack
    // reconstruction) needs eval() to run at all — confirmed live: without
    // 'unsafe-eval' the /finance/login page hard-errors on every click in
    // `next dev`. Production never needs it, so only relax this in dev.
    const scriptSrc =
      process.env.NODE_ENV === "production"
        ? "script-src 'self' 'unsafe-inline'"
        : "script-src 'self' 'unsafe-inline' 'unsafe-eval'";

    return [
      // The internal areas (/finance and /outreach) get the same locked-down
      // headers. See proxy.ts for the session gate.
      ...["/finance/:path*", "/outreach/:path*"].map((source) => (
      {
        // Internal-only, auth-gated route (see proxy.ts + AGENTS.md). Blocks
        // third-party script/style/frame origins entirely. Keeps
        // 'unsafe-inline' on script/style: Next.js's __NEXT_DATA__ hydration
        // payload and next/font's injected @font-face rules aren't verifiable
        // against a stricter nonce-based CSP without a live browser pass
        // against real data — tighten this once that's been tested.
        source,
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              scriptSrc,
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self'",
              "img-src 'self' data:",
              "connect-src 'self'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          // Every /finance response depends on the session cookie — without
          // this, Vercel's default `public, max-age=3600` lets the browser
          // (or any intermediary cache) reuse a pre-login redirect response
          // after a real login. Confirmed live: the middleware's 307 to
          // /finance/login carried the public/cacheable default, which is
          // exactly what made a fresh, successful OTP login still land back
          // on the login page — the browser could serve its own cached
          // redirect instead of re-checking the new cookie with the server.
          { key: "Cache-Control", value: "private, no-store" },
        ],
      }
      )),
    ];
  },
};

export default withNextIntl(nextConfig);
