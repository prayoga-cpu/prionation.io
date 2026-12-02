import { after, NextRequest, NextResponse } from "next/server";
import { intakeSchema } from "@/lib/forms/schemas";
import { intakeToNotionProperties } from "@/lib/notion/mappers";
import { notion } from "@/lib/notion/client";
import { DB } from "@/lib/notion/databases";
import { rateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import {
  sendIntakeNotification,
  sendIntakeConfirmation,
} from "@/lib/notify/templates";
import { sendIntakeToDiscord } from "@/lib/notify/discord";
import { syncIntakeToSalesPipeline } from "@/lib/notion/sync";
import { scheduleFollowups } from "@/lib/notify/followup";
import { recordWebsiteEnquiry } from "@/lib/outreach/service";
import { sendMetaLead } from "@/lib/analytics/meta-capi";
import { SITE_URL } from "@/lib/seo/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limit
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
    const rl = await rateLimit("intake", ip);
    if (!rl.success) {
      return NextResponse.json(
        { error: "Too many submissions. Try again in an hour." },
        { status: 429 },
      );
    }

    // 2. Parse and validate
    const body = await req.json();
    const parsed = intakeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid submission", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    // 3. Honeypot, silent reject if filled
    if (parsed.data.honeypot) {
      return NextResponse.json({ success: true });
    }

    // 4. Verify Turnstile
    const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Verification failed" },
        { status: 403 },
      );
    }

    // 5. Write to PN_Intake (raw inbox, authoritative)
    const page = await notion.pages.create({
      parent: { database_id: DB.INTAKE },
      properties: intakeToNotionProperties(parsed.data),
    });

    // 6. Sync to Sales Pipeline. (The old revenue/budget disqualification rules
    // went away with the 4-field Blueprint Sprint form: every enquiry is synced.)
    try {
      const pipelineUrl = await syncIntakeToSalesPipeline(parsed.data, page.id);
      await notion.pages.update({
        page_id: page.id,
        properties: {
          "Sync Status": { select: { name: "Synced" } },
          "Sales Pipeline Link": { url: pipelineUrl },
        },
      });
    } catch (syncError) {
      console.error("[intake] Sales Pipeline sync failed", syncError);
      await notion.pages.update({
        page_id: page.id,
        properties: { "Sync Status": { select: { name: "Failed" } } },
      });
    }

    // 7. Notify the team, confirm to the submitter, schedule the follow-up
    // emails and report the lead to Meta. Inside after(): the response goes out
    // at once, and Vercel keeps the function alive until these finish (promises
    // left un-awaited get frozen with the instance; see the booking route).
    const p = parsed.data;
    const userAgent = req.headers.get("user-agent") ?? undefined;
    after(async () => {
      const sends: Record<string, Promise<unknown>> = {
        notification: sendIntakeNotification(p),
        confirmation: sendIntakeConfirmation(p),
        discord: sendIntakeToDiscord(p),
        // The request also becomes a lead in the Outreach workspace, with the
        // ids of its scheduled emails so a reply there can cancel them.
        outreach: scheduleFollowups(
          { name: p.yourName, company: p.company, email: p.email },
          p.locale ?? p.landingLocale,
        )
          .catch((e) => {
            console.error("[intake] followups failed", e);
            return [] as string[];
          })
          .then((followupIds) =>
            recordWebsiteEnquiry({
              name: p.yourName,
              company: p.company,
              email: p.email,
              phone: p.whatsapp,
              notes: `Team size: ${p.teamSize}. ${p.bottleneck}`,
              followupIds,
            }),
          ),
      };
      // Only when the visitor allowed advertising measurement in the browser.
      if (p.adConsent && p.metaEventId) {
        sends.meta = sendMetaLead({
          eventId: p.metaEventId,
          sourceUrl: p.pageUrl ?? SITE_URL,
          email: p.email || undefined,
          phone: p.whatsapp || undefined,
          ip: ip === "unknown" ? undefined : ip,
          userAgent,
          fbp: p.fbp,
          fbc: p.fbc,
        });
      }
      for (const [name, pending] of Object.entries(sends)) {
        try {
          const res = await pending;
          if (res && typeof res === "object" && "error" in res && res.error) {
            console.error(`[intake] ${name} failed`, res.error);
          }
        } catch (e) {
          console.error(`[intake] ${name} failed`, e);
        }
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[intake] Route error", error);
    return NextResponse.json(
      { error: "Submission failed. Please try again." },
      { status: 500 },
    );
  }
}
