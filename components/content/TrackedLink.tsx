"use client";

import type { ComponentProps } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";

/* A locale-aware link that records one analytics event on click. Lets server
   components (ContentArticle) keep their tracked calls-to-action without
   turning the whole article into client code. */
export function TrackedLink({
  event,
  params,
  ...props
}: ComponentProps<typeof Link> & {
  event: string;
  params: Record<string, string>;
}) {
  return <Link {...props} onClick={() => trackEvent(event, params)} />;
}
