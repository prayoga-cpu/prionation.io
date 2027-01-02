"use client";

import { bookHref } from "@/lib/content/next-step";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";
import { ITEMS, parseAmount, quoteTotal, type ItemKey, type Quote } from "@/lib/content/erp-quote";

// "Compare two ERP quotes over three years" — on the ERP cost guide. The visitor
// types what each quote says for the six items of the bill; nothing is
// pre-filled, so no price is invented. The result is the three-year total of
// what was entered and, for each quote, the items it leaves out (the questions
// to ask the vendor in writing). Nothing is sent or saved.

type Text = {
  title: string;
  intro: string;
  users: string;
  quoteA: string;
  quoteB: string;
  items: Record<ItemKey, string>;
  hints: Record<"perUserMonth" | "once" | "perYear", string>;
  itemLabel: string;
  resultLabel: string;
  pending: string;
  total: string;
  leavesOut: string;
  complete: string;
  cheaper: (name: string, diff: string) => string;
  same: string;
  notComparable: string;
  ask: string;
  cta: string;
  numberLocale: string;
};

const TEXT: Record<string, Text> = {
  en: {
    title: "Compare two ERP quotes over three years",
    intro: "Type what each quote says, in the quote's currency. Leave a box empty when the quote does not mention that item. Nothing is sent or saved.",
    users: "Number of users",
    quoteA: "Quote A",
    quoteB: "Quote B",
    items: {
      subscription: "Subscription or licence",
      setup: "Setup",
      data: "Moving your data",
      training: "Training",
      connections: "Connections to other tools",
      changes: "Changes after launch",
    },
    hints: { perUserMonth: "per user, per month", once: "once", perYear: "per year" },
    itemLabel: "Cost item",
    resultLabel: "Over three years",
    pending: "Enter the number of users and at least the subscription of one quote.",
    total: "Total entered",
    leavesOut: "Leaves out:",
    complete: "All six items are priced.",
    cheaper: (name, diff) => `${name} costs ${diff} less over three years, on what the quotes say.`,
    same: "Both quotes come to the same total over three years.",
    notComparable: "Not comparable yet: at least one quote leaves items out.",
    ask: "Ask the vendor to price the missing items in writing. A quote that leaves them out is not cheaper, it is incomplete.",
    cta: "Get a fixed price after a working demo",
    numberLocale: "en-GB",
  },
  fr: {
    title: "Comparer deux devis d'ERP sur trois ans",
    intro: "Saisissez ce que dit chaque devis, dans sa devise. Laissez une case vide quand le devis ne mentionne pas le poste. Rien n'est envoyé ni enregistré.",
    users: "Nombre d'utilisateurs",
    quoteA: "Devis A",
    quoteB: "Devis B",
    items: {
      subscription: "Abonnement ou licence",
      setup: "Paramétrage",
      data: "Reprise des données",
      training: "Formation",
      connections: "Connexions aux autres outils",
      changes: "Évolutions après le lancement",
    },
    hints: { perUserMonth: "par utilisateur et par mois", once: "une fois", perYear: "par an" },
    itemLabel: "Poste de coût",
    resultLabel: "Sur trois ans",
    pending: "Saisissez le nombre d'utilisateurs et au moins l'abonnement d'un devis.",
    total: "Total saisi",
    leavesOut: "Oublie :",
    complete: "Les six postes sont chiffrés.",
    cheaper: (name, diff) => `${name} coûte ${diff} de moins sur trois ans, d'après ce que disent les devis.`,
    same: "Les deux devis arrivent au même total sur trois ans.",
    notComparable: "Pas encore comparables : au moins un devis oublie des postes.",
    ask: "Demandez à l'éditeur de chiffrer par écrit les postes manquants. Un devis qui les oublie n'est pas moins cher, il est incomplet.",
    cta: "Obtenir un prix fixe après une démo",
    numberLocale: "fr-FR",
  },
  id: {
    title: "Bandingkan dua penawaran ERP selama tiga tahun",
    intro: "Ketik isi setiap penawaran, dalam mata uang penawaran itu. Biarkan kotak kosong jika penawaran tidak menyebut pos tersebut. Tidak ada yang dikirim atau disimpan.",
    users: "Jumlah pengguna",
    quoteA: "Penawaran A",
    quoteB: "Penawaran B",
    items: {
      subscription: "Langganan atau lisensi",
      setup: "Pengaturan",
      data: "Pemindahan data",
      training: "Pelatihan",
      connections: "Integrasi dengan tool lain",
      changes: "Perubahan setelah rilis",
    },
    hints: { perUserMonth: "per pengguna, per bulan", once: "sekali", perYear: "per tahun" },
    itemLabel: "Pos biaya",
    resultLabel: "Selama tiga tahun",
    pending: "Isi jumlah pengguna dan minimal biaya langganan dari satu penawaran.",
    total: "Total yang diisi",
    leavesOut: "Belum mencantumkan:",
    complete: "Keenam pos sudah ada harganya.",
    cheaper: (name, diff) => `${name} lebih murah ${diff} selama tiga tahun, berdasarkan isi penawaran.`,
    same: "Kedua penawaran sama totalnya selama tiga tahun.",
    notComparable: "Belum bisa dibandingkan: setidaknya satu penawaran belum mencantumkan semua pos.",
    ask: "Minta vendor mencantumkan harga pos yang kurang secara tertulis. Penawaran yang melewatkannya bukan lebih murah, tetapi belum lengkap.",
    cta: "Dapatkan harga tetap setelah demo",
    numberLocale: "id-ID",
  },
};

const INPUT_CLS =
  "w-full h-9 px-2 rounded-lg bg-transparent border border-line-soft text-white text-base font-sans tabular-nums placeholder:text-muted focus:outline-none focus:border-accent";

export function ErpQuoteCheck({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [users, setUsers] = useState("");
  const [a, setA] = useState<Quote>({});
  const [b, setB] = useState<Quote>({});
  const reported = useRef(false);

  const n = parseAmount(users) ?? 0;
  const ra = useMemo(() => quoteTotal(a, n), [a, n]);
  const rb = useMemo(() => quoteTotal(b, n), [b, n]);
  const hasA = !ra.missing.includes("subscription");
  const hasB = !rb.missing.includes("subscription");
  const ready = n > 0 && (hasA || hasB);
  const fmt = (v: number) => new Intl.NumberFormat(t.numberLocale, { maximumFractionDigits: 0 }).format(v);

  useEffect(() => {
    if (ready && !reported.current) {
      reported.current = true;
      trackEvent("erp_quote_check", { locale, quotes: hasA && hasB ? 2 : 1 });
    }
  }, [ready, hasA, hasB, locale]);

  const both = hasA && hasB;
  const comparable = both && ra.missing.length === 0 && rb.missing.length === 0;
  let verdict: string | null = null;
  if (both) {
    if (!comparable) verdict = t.notComparable;
    else if (Math.round(ra.total) === Math.round(rb.total)) verdict = t.same;
    else
      verdict = ra.total < rb.total ? t.cheaper(t.quoteA, fmt(rb.total - ra.total)) : t.cheaper(t.quoteB, fmt(ra.total - rb.total));
  }

  const results: { name: string; r: typeof ra; shown: boolean }[] = [
    { name: t.quoteA, r: ra, shown: hasA },
    { name: t.quoteB, r: rb, shown: hasB },
  ];

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4 sm:mb-6">{t.intro}</p>

      <label className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
        <span className="text-soft text-[14px]">{t.users}</span>
        <input
          inputMode="numeric"
          autoComplete="off"
          value={users}
          onChange={(e) => setUsers(e.target.value)}
          className={`${INPUT_CLS} max-w-[96px] sm:max-w-[132px]`}
          placeholder="20"
        />
      </label>

      <div role="table" aria-label={t.title} className="flex flex-col gap-2 sm:gap-3">
        <div role="row" className="grid grid-cols-[1fr_84px_84px] sm:grid-cols-[1fr_132px_132px] gap-2 sm:gap-3 items-end">
          {/* The slot stays in the grid; only its text is visually hidden. */}
          <span role="columnheader">
            <span className="sr-only">{t.itemLabel}</span>
          </span>
          <span role="columnheader" className="text-muted text-[12px] font-sans text-center">{t.quoteA}</span>
          <span role="columnheader" className="text-muted text-[12px] font-sans text-center">{t.quoteB}</span>
        </div>
        {ITEMS.map(({ key, kind }) => (
          <div role="row" key={key} className="grid grid-cols-[1fr_84px_84px] sm:grid-cols-[1fr_132px_132px] gap-2 sm:gap-3 items-center">
            <div role="rowheader" className="min-w-0">
              <div className="text-soft text-[14px] leading-snug">{t.items[key]}</div>
              <div className="text-muted text-[12px] leading-snug">{t.hints[kind]}</div>
            </div>
            {([
              [a, setA, t.quoteA],
              [b, setB, t.quoteB],
            ] as const).map(([q, set, name]) => (
              <div role="cell" key={name}>
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  aria-label={`${name}: ${t.items[key]} (${t.hints[kind]})`}
                  value={q[key] ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    set((prev: Quote) => ({ ...prev, [key]: v }));
                  }}
                  className={INPUT_CLS}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div aria-live="polite" className="mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-line-soft">
        <div className="text-muted text-[12px] font-sans mb-2">{t.resultLabel}</div>
        {!ready ? (
          <p className="text-soft text-[14px] leading-[1.65]">{t.pending}</p>
        ) : (
          <>
            <div className="flex flex-col gap-3 mb-4">
              {results
                .filter((x) => x.shown)
                .map(({ name, r }) => (
                  <div key={name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-soft text-[14px]">
                        {name} · {t.total}
                      </span>
                      <span className="font-sans font-semibold text-white text-[16px] sm:text-[18px] tabular-nums">{fmt(r.total)}</span>
                    </div>
                    <p className="text-muted text-[12px] leading-snug mt-0.5">
                      {r.missing.length === 0 ? t.complete : `${t.leavesOut} ${r.missing.map((k) => t.items[k].toLowerCase()).join(", ")}`}
                    </p>
                  </div>
                ))}
            </div>
            {verdict && <p className="text-white text-[14px] leading-[1.65] mb-3">{verdict}</p>}
            {(ra.missing.length > 0 && hasA) || (rb.missing.length > 0 && hasB) ? (
              <p className="text-soft text-[14px] leading-[1.65] mb-4">{t.ask}</p>
            ) : null}
            <Link
              href={bookHref("quote", "tool/erp-quote")}
              onClick={() => trackEvent("guide_cta_click", { section: "guides", slug: "erp-quote-check", locale })}
              className="inline-flex items-center gap-2 px-5 h-9 rounded-full bg-accent text-white font-sans font-semibold text-[13px] hover:bg-accent/90 transition-colors"
            >
              {t.cta} <span aria-hidden="true" className="text-[11px] opacity-80">→</span>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
