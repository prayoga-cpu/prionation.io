import { NextRequest } from "next/server";
import { cancelFollowups, followupSecret } from "@/lib/notify/followup";
import { followupLocale, readUnsubscribe, type FollowupLocale } from "@/lib/notify/followup-content";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/seo/site";

// The stop link in the follow-up emails.
//
// GET shows a page with one button and changes nothing: mail scanners and link
// previews open every link in an email, and must not unsubscribe people by
// doing so. POST does the work: it is what the button sends, and what mail
// apps send for their own one-click "Unsubscribe" (RFC 8058).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COPY: Record<FollowupLocale, { title: string; ask: string; button: string; done: string; bad: string; home: string }> = {
  en: {
    title: "Stop these emails",
    ask: "Stop the follow-up emails about your Blueprint Sprint request?",
    button: "Yes, stop them",
    done: "Done. You will not receive any more follow-up emails from us.",
    bad: "This link is not valid. Write to us and we will stop the emails by hand:",
    home: "Back to the site",
  },
  fr: {
    title: "Ne plus recevoir ces e-mails",
    ask: "Arrêter les e-mails de suivi concernant votre demande de Blueprint Sprint ?",
    button: "Oui, arrêter",
    done: "C'est fait. Vous ne recevrez plus d'e-mails de suivi de notre part.",
    bad: "Ce lien n'est pas valide. Écrivez-nous et nous arrêterons les e-mails à la main :",
    home: "Retour au site",
  },
  id: {
    title: "Hentikan email ini",
    ask: "Hentikan email lanjutan tentang permintaan Blueprint Sprint Anda?",
    button: "Ya, hentikan",
    done: "Selesai. Anda tidak akan menerima email lanjutan lagi dari kami.",
    bad: "Tautan ini tidak valid. Hubungi kami dan kami akan menghentikannya secara manual:",
    home: "Kembali ke situs",
  },
};

function page(locale: FollowupLocale, inner: string, status = 200) {
  const c = COPY[locale];
  const html = `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="robots" content="noindex"/>
<title>${c.title} · PRIONATION.io</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#08090d;color:#fff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;}
  main{max-width:440px;padding:32px 24px;text-align:center;}
  p{font-size:16px;line-height:1.6;color:#babbbe;margin:0 0 24px;}
  button{font:inherit;font-weight:600;color:#08090d;background:#fff;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;}
  a{color:#8b95ff;}
</style>
</head>
<body><main>${inner}</main></body>
</html>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}

const home = (l: FollowupLocale) => `<p><a href="${SITE_URL}/${l}">${COPY[l].home}</a></p>`;

const invalid = (l: FollowupLocale) =>
  page(l, `<p>${COPY[l].bad} <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>`, 400);

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const l = followupLocale(params.get("l") ?? undefined);
  if (!readUnsubscribe(params, followupSecret())) return invalid(l);
  // The form posts back to this same address, query string included.
  return page(l, `<p>${COPY[l].ask}</p><form method="post"><button type="submit">${COPY[l].button}</button></form>`);
}

export async function POST(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const l = followupLocale(params.get("l") ?? undefined);
  const ids = readUnsubscribe(params, followupSecret());
  if (!ids) return invalid(l);
  await cancelFollowups(ids);
  return page(l, `<p>${COPY[l].done}</p>${home(l)}`);
}
