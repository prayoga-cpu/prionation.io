// The follow-up emails a Blueprint Sprint enquiry receives after the instant
// confirmation: what they say, when they go out, and the signed link that
// stops them. Pure (no Resend, no env), so it is unit-tested
// (tests/notify/followup.test.ts). Sending lives in ./followup.ts.
//
// Rules for the copy: plain words for a business owner, and only facts the
// site already states (2 weeks, €300, half to start and half at the demo, the
// amount counts toward the build, you keep the blueprint, roadmap and demo).
// No invented numbers. Every email says how to stop the series.

import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL, CONTACT_EMAIL } from "@/lib/seo/site";

export type FollowupLocale = "en" | "fr" | "id";

export type FollowupLead = { name: string; company: string };

type Block = string | { list: string[] } | { link: { label: string; href: string } };

type StepCopy = { subject: string; blocks: Block[] };

/** Days after the enquiry on which each email goes out. */
export const FOLLOWUP_DAYS = [2, 5, 9] as const;

export function followupLocale(value: string | undefined): FollowupLocale {
  return value === "fr" || value === "id" ? value : "en";
}

const links = (l: FollowupLocale) => ({
  // UTM-tagged so a visit from these emails shows up as its own channel.
  book: `${SITE_URL}/${l}?utm_source=followup&utm_medium=email#engage?tab=meet`,
  sprint: `${SITE_URL}/${l}/blueprint-sprint?utm_source=followup&utm_medium=email`,
  cost: `${SITE_URL}/${l}/guides/custom-operations-system-cost?utm_source=followup&utm_medium=email`,
  work: `${SITE_URL}/${l}/showcases?utm_source=followup&utm_medium=email`,
});

const COPY: Record<FollowupLocale, (lead: FollowupLead) => StepCopy[]> = {
  en: ({ name, company }) => {
    const u = links("en");
    return [
      {
        subject: "Three things worth having at hand for our first call",
        blocks: [
          `Hi ${name},`,
          `Thank you again for telling us what slows ${company} down. The first call is 30 minutes, and it goes further when you have these three things nearby:`,
          {
            list: [
              "The spreadsheet or tool your team opens most often. A screenshot is enough.",
              "One recent example of the problem you described: an order typed twice, a number that did not match, a message that got lost.",
              "Who touches the work from start to finish, by role. No names needed.",
            ],
          },
          "That is all. You do not need a specification or a budget.",
          "If we have not fixed a time yet, you can pick one here:",
          { link: { label: "Choose a time for the call", href: u.book } },
          "Already talking with us? Then you can ignore this note.",
        ],
      },
      {
        subject: "How the Blueprint Sprint works, and what it costs",
        blocks: [
          `Hi ${name},`,
          "A short summary of what you asked about, so you have it in one place.",
          {
            list: [
              "Week 1: we turn your problems and your data into a blueprint and a roadmap.",
              "Week 2: we build a working demo you can click.",
              "It costs €300: half to start, half when the demo is ready.",
              "The €300 counts toward your first version if you continue, and you keep the blueprint, the roadmap and the demo if you stop.",
            ],
          },
          "You get a fixed price for the first version only after you have seen the demo.",
          { link: { label: "See the two weeks in detail", href: u.sprint } },
          "If you are still weighing the size of the whole project, this guide explains what drives the cost of a system like this:",
          { link: { label: "What a custom operations system costs", href: u.cost } },
        ],
      },
      {
        subject: `Is ${company} still running on the spreadsheet?`,
        blocks: [
          `Hi ${name},`,
          "This is the last automatic note from us.",
          `If the timing is wrong for ${company}, that is fine: nothing else will arrive unless you write to us.`,
          "If the problem is still there and you would like to talk it through, reply to this email or pick a time:",
          { link: { label: "Choose a time for a 30-minute call", href: u.book } },
          "And if you would rather look first, here is what we built for other owners:",
          { link: { label: "See the systems we built", href: u.work } },
        ],
      },
    ];
  },
  fr: ({ name, company }) => {
    const u = links("fr");
    return [
      {
        subject: "Trois choses à avoir sous la main pour notre premier échange",
        blocks: [
          `Bonjour ${name},`,
          `Merci encore de nous avoir expliqué ce qui ralentit ${company}. Le premier échange dure 30 minutes, et il est plus utile si vous avez ces trois éléments à portée de main :`,
          {
            list: [
              "Le fichier Excel ou l'outil que votre équipe ouvre le plus souvent. Une capture d'écran suffit.",
              "Un exemple récent du problème que vous avez décrit : une commande saisie deux fois, un chiffre qui ne correspond pas, un message perdu.",
              "Qui intervient du début à la fin, par rôle. Pas besoin de noms.",
            ],
          },
          "C'est tout. Vous n'avez besoin ni d'un cahier des charges ni d'un budget.",
          "Si nous n'avons pas encore fixé d'horaire, vous pouvez en choisir un ici :",
          { link: { label: "Choisir un horaire pour l'échange", href: u.book } },
          "Nous sommes déjà en contact ? Vous pouvez alors ignorer ce message.",
        ],
      },
      {
        subject: "Comment se déroule le Blueprint Sprint, et ce qu'il coûte",
        blocks: [
          `Bonjour ${name},`,
          "Un court résumé de ce que vous avez demandé, pour l'avoir au même endroit.",
          {
            list: [
              "Semaine 1 : nous transformons vos problèmes et vos données en un plan et une feuille de route.",
              "Semaine 2 : nous construisons une démo fonctionnelle sur laquelle vous pouvez cliquer.",
              "Le prix est de 300 € : la moitié au démarrage, l'autre moitié quand la démo est prête.",
              "Les 300 € sont déduits de votre première version si vous continuez, et vous gardez le plan, la feuille de route et la démo si vous arrêtez.",
            ],
          },
          "Vous recevez un prix fixe pour la première version seulement après avoir vu la démo.",
          { link: { label: "Voir les deux semaines en détail", href: u.sprint } },
          "Si vous réfléchissez encore à la taille du projet complet, ce guide explique ce qui fait le coût d'un logiciel métier sur mesure :",
          { link: { label: "Combien coûte un logiciel métier sur mesure", href: u.cost } },
        ],
      },
      {
        subject: `${company} tourne-t-elle encore sur le fichier Excel ?`,
        blocks: [
          `Bonjour ${name},`,
          "Ceci est notre dernier message automatique.",
          `Si ce n'est pas le bon moment pour ${company}, aucun souci : vous ne recevrez plus rien de notre part, sauf si vous nous écrivez.`,
          "Si le problème est toujours là et que vous souhaitez en parler, répondez à cet e-mail ou choisissez un horaire :",
          { link: { label: "Choisir un horaire pour un échange de 30 minutes", href: u.book } },
          "Et si vous préférez d'abord regarder, voici ce que nous avons construit pour d'autres dirigeants :",
          { link: { label: "Voir les systèmes que nous avons construits", href: u.work } },
        ],
      },
    ];
  },
  id: ({ name, company }) => {
    const u = links("id");
    return [
      {
        subject: "Tiga hal yang sebaiknya disiapkan untuk panggilan pertama kita",
        blocks: [
          `Halo ${name},`,
          `Terima kasih sudah menceritakan apa yang memperlambat ${company}. Panggilan pertama berlangsung 30 menit, dan akan lebih berguna jika tiga hal ini ada di dekat Anda:`,
          {
            list: [
              "Spreadsheet atau alat yang paling sering dibuka tim Anda. Tangkapan layar sudah cukup.",
              "Satu contoh terbaru dari masalah yang Anda ceritakan: pesanan yang diketik dua kali, angka yang tidak cocok, pesan yang hilang.",
              "Siapa saja yang menangani pekerjaan itu dari awal sampai akhir, berdasarkan peran. Tidak perlu nama.",
            ],
          },
          "Itu saja. Anda tidak perlu menyiapkan spesifikasi atau anggaran.",
          "Jika kita belum menentukan waktu, Anda bisa memilihnya di sini:",
          { link: { label: "Pilih waktu untuk panggilan", href: u.book } },
          "Sudah berkomunikasi dengan kami? Abaikan saja pesan ini.",
        ],
      },
      {
        subject: "Cara kerja Blueprint Sprint, dan biayanya",
        blocks: [
          `Halo ${name},`,
          "Ringkasan singkat dari yang Anda tanyakan, supaya ada di satu tempat.",
          {
            list: [
              "Minggu 1: kami mengubah masalah dan data Anda menjadi blueprint dan roadmap.",
              "Minggu 2: kami membangun demo yang berfungsi dan bisa Anda klik.",
              "Biayanya €300: setengah di awal, setengah saat demo siap.",
              "€300 itu diperhitungkan ke versi pertama jika Anda lanjut, dan blueprint, roadmap serta demo tetap milik Anda jika berhenti.",
            ],
          },
          "Harga tetap untuk versi pertama baru diberikan setelah Anda melihat demo.",
          { link: { label: "Lihat rincian dua minggu itu", href: u.sprint } },
          "Jika Anda masih menimbang besarnya proyek secara keseluruhan, panduan ini menjelaskan apa yang menentukan biaya sistem seperti ini:",
          { link: { label: "Berapa biaya sistem operasional khusus", href: u.cost } },
        ],
      },
      {
        subject: `Apakah ${company} masih berjalan dengan spreadsheet?`,
        blocks: [
          `Halo ${name},`,
          "Ini pesan otomatis terakhir dari kami.",
          `Jika waktunya belum tepat untuk ${company}, tidak masalah: tidak akan ada pesan lagi kecuali Anda menghubungi kami.`,
          "Jika masalahnya masih ada dan Anda ingin membahasnya, balas email ini atau pilih waktu:",
          { link: { label: "Pilih waktu untuk panggilan 30 menit", href: u.book } },
          "Dan jika Anda ingin melihat-lihat dulu, ini yang kami bangun untuk pemilik usaha lain:",
          { link: { label: "Lihat sistem yang kami bangun", href: u.work } },
        ],
      },
    ];
  },
};

const FOOTER: Record<FollowupLocale, { sign: string; why: string; stop: string }> = {
  en: {
    sign: "The PRIONATION team",
    why: "You are receiving this because you sent a Blueprint Sprint request on prionation.io.",
    stop: "Stop these emails",
  },
  fr: {
    sign: "L'équipe PRIONATION",
    why: "Vous recevez ce message parce que vous avez envoyé une demande de Blueprint Sprint sur prionation.io.",
    stop: "Ne plus recevoir ces e-mails",
  },
  id: {
    sign: "Tim PRIONATION",
    why: "Anda menerima email ini karena mengirim permintaan Blueprint Sprint di prionation.io.",
    stop: "Hentikan email ini",
  },
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export type FollowupEmail = { day: number; subject: string; html: string; text: string };

/**
 * The three emails for one lead, in sending order. `unsubscribeUrls[i]` is the
 * stop link printed in email i.
 */
export function buildFollowups(
  lead: FollowupLead,
  locale: FollowupLocale,
  unsubscribeUrls: readonly string[],
): FollowupEmail[] {
  const f = FOOTER[locale];
  // Subjects and bodies are built from the raw values; HTML is escaped below,
  // block by block, so a name like "<b>" cannot inject markup.
  return COPY[locale](lead).map((step, i) => {
    const stopUrl = unsubscribeUrls[i] ?? "";
    const p = (inner: string) =>
      `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#1f2330;">${inner}</p>`;
    const body = step.blocks
      .map((b) => {
        if (typeof b === "string") return p(esc(b));
        if ("list" in b) {
          return `<ul style="margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.6;color:#1f2330;">${b.list
            .map((item) => `<li style="margin-bottom:8px;">${esc(item)}</li>`)
            .join("")}</ul>`;
        }
        return p(`<a href="${esc(b.link.href)}" style="color:#4752c4;font-weight:600;">${esc(b.link.label)} →</a>`);
      })
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="${locale}">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:24px 16px;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<div style="max-width:560px;margin:0 auto;">
${body}
${p(`${esc(f.sign)}<br/><a href="mailto:${CONTACT_EMAIL}" style="color:#4752c4;">${CONTACT_EMAIL}</a>`)}
<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #e3e5ea;font-size:12px;line-height:1.6;color:#6b7080;">
${esc(f.why)} <a href="${esc(stopUrl)}" style="color:#6b7080;text-decoration:underline;">${esc(f.stop)}</a>
</p>
</div>
</body>
</html>`;

    const text = [
      ...step.blocks.map((b) => {
        if (typeof b === "string") return b;
        if ("list" in b) return b.list.map((item) => `- ${item}`).join("\n");
        return `${b.link.label}: ${b.link.href}`;
      }),
      `${f.sign}\n${CONTACT_EMAIL}`,
      `${f.why}\n${f.stop}: ${stopUrl}`,
    ].join("\n\n");

    return { day: FOLLOWUP_DAYS[i], subject: step.subject, html, text };
  });
}

// ─── the stop link ─────────────────────────────────────────────────────────
// Stateless: the link in each email carries the ids of the emails still
// scheduled after it, signed so nobody can cancel other people's emails by
// guessing ids. There is no list to store or look up.

const ID_RE = /^[0-9a-f-]{36}$/i;

export function signIds(ids: readonly string[], secret: string): string {
  return createHmac("sha256", secret).update(ids.join(",")).digest("hex");
}

export function unsubscribeUrl(ids: readonly string[], locale: FollowupLocale, secret: string): string {
  const q = new URLSearchParams({ l: locale, i: ids.join(","), s: signIds(ids, secret) });
  return `${SITE_URL}/api/unsubscribe?${q.toString()}`;
}

/** The email ids a stop link may cancel, or null when the link is not ours. */
export function readUnsubscribe(params: URLSearchParams, secret: string): string[] | null {
  const raw = params.get("i") ?? "";
  const sig = params.get("s") ?? "";
  const ids = raw === "" ? [] : raw.split(",");
  if (ids.length > 5 || ids.some((id) => !ID_RE.test(id))) return null;
  const expected = Buffer.from(signIds(ids, secret), "hex");
  const given = Buffer.from(/^[0-9a-f]{64}$/i.test(sig) ? sig : "", "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return ids;
}
