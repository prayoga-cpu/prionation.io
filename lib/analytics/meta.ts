// One switch for everything Meta (Facebook/Instagram ads) on the site: the
// browser Pixel (components/MetaPixel.tsx), the server Conversions API
// (lib/analytics/meta-capi.ts) and the cookie-banner / privacy wording.
//
// OFF since 2026-12-14 (v3.30.2): no Meta ads are running, and the Pixel's
// third-party cookies were the only thing keeping Lighthouse "Best practices"
// at 77. The fbq(...) calls spread through the forms stay in place and do
// nothing while the Pixel is not loaded.
//
// To run Meta ads again: set this to true, keep NEXT_PUBLIC_META_PIXEL_ID in
// Vercel (and META_CAPI_ACCESS_TOKEN for server events), add a changelog entry,
// and deploy. Turn it on about a week before the campaign so Meta has data.
export const META_PIXEL_ENABLED = false;
