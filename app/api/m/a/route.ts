import { recordAiVisit, shouldIgnore } from "@/lib/analytics/counter";

// Counts a visit that arrived from an AI assistant (components/AiReferral.tsx
// sends a beacon once per page load). Anonymous daily totals only: assistant,
// language and site section. See lib/analytics/counter.ts for the privacy design.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HEADERS = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

export async function POST(req: Request) {
  if (!shouldIgnore(req)) {
    const url = new URL(req.url);
    try {
      await recordAiVisit({
        source: url.searchParams.get("s"),
        locale: url.searchParams.get("l"),
        section: url.searchParams.get("p"),
      });
    } catch (e) {
      console.error("[m/a] count failed", e);
    }
  }
  return new Response(null, { status: 204, headers: HEADERS });
}
