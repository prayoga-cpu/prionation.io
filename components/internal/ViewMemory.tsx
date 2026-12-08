"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useSyncExternalStore, type ComponentProps } from "react";
import { REMEMBERED_PARAMS, remembersScroll, restoreTarget, scrollFor, viewOf, type SavedScroll } from "@/lib/ui/view-memory";
import { readView, subscribeView, writeView } from "@/lib/ui/view-store";

const viewKey = (pathname: string) => `search:${pathname}`;
const scrollKey = (pathname: string) => `scroll:${pathname}`;

/**
 * Keeps each internal page as it was left: the filters and sort in the address,
 * and the scroll position. Mounted once in the Outreach and Finance layouts.
 * Opening a page without filters puts the last ones back; changing a filter
 * starts that view at the top.
 */
function Memory() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const router = useRouter();

  useEffect(() => {
    const keys = REMEMBERED_PARAMS[pathname] ?? [];
    const target = restoreTarget(pathname, search, readView(viewKey(pathname)));
    if (target) {
      router.replace(target + window.location.hash, { scroll: false });
      return;
    }
    const view = viewOf(search, keys);
    if (view) writeView(viewKey(pathname), view);
    if (!remembersScroll(pathname)) return;

    const wanted = window.location.hash ? 0 : scrollFor(readView(scrollKey(pathname)), view);
    let restoring = wanted > 0;
    let live = true;
    let timer = 0;
    let frame = 0;

    const save = () => {
      frame = 0;
      // A scroll that belongs to the next page (the jump to its top) is not this page's position.
      if (!live || restoring || window.location.pathname !== pathname || viewOf(window.location.search, keys) !== view) return;
      writeView(scrollKey(pathname), JSON.stringify({ view, y: Math.round(window.scrollY) } satisfies SavedScroll), false);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(save); };
    const stopRestoring = () => { restoring = false; };

    // The page may still be growing (images, late rows): try again until the offset is reached.
    const restore = (attempt: number) => {
      if (!live || !restoring) return;
      window.scrollTo(0, wanted);
      if (Math.abs(window.scrollY - wanted) > 2 && attempt < 15) timer = window.setTimeout(() => restore(attempt + 1), 100);
      else restoring = false;
    };
    if (restoring) {
      // A new view starts at the top; write that down so an old offset is not reused.
      timer = window.setTimeout(() => restore(0), 0);
    } else {
      writeView(scrollKey(pathname), JSON.stringify({ view, y: Math.round(window.scrollY) } satisfies SavedScroll), false);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", save);
    // The person takes over: stop putting the page back.
    window.addEventListener("wheel", stopRestoring, { passive: true });
    window.addEventListener("touchstart", stopRestoring, { passive: true });
    window.addEventListener("keydown", stopRestoring);
    return () => {
      live = false;
      window.clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", save);
      window.removeEventListener("wheel", stopRestoring);
      window.removeEventListener("touchstart", stopRestoring);
      window.removeEventListener("keydown", stopRestoring);
    };
  }, [pathname, search, router]);

  return null;
}

export function ViewMemory() {
  // useSearchParams needs a Suspense boundary on any page that can be prerendered.
  return <Suspense fallback={null}><Memory /></Suspense>;
}

/** A link to a page that opens it with the view last used there (filters, sort). */
export function RememberedLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const saved = useSyncExternalStore(subscribeView, () => readView(viewKey(href)), () => null);
  const view = saved ? viewOf(saved, REMEMBERED_PARAMS[href] ?? []) : "";
  return <Link href={view ? `${href}?${view}` : href} {...rest} />;
}
