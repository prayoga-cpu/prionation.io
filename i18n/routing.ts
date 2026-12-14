import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'fr', 'id'],
 
  // Used when no locale matches
  defaultLocale: 'en',

  // Every page already declares its own hreflang set (incl. x-default → /en/…)
  // in generateMetadata. The middleware's Link header would add a second,
  // conflicting x-default (/guides/… with no locale), so it is switched off.
  alternateLinks: false
});
 
// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
