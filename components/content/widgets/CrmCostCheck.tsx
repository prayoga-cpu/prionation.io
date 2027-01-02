"use client";

import { bookHref } from "@/lib/content/next-step";
import { useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";
import { CRM_EXAMPLE, crmCost, type CrmField, type CrmInputs } from "@/lib/content/crm-cost";

// "CRM: buy or build over three years" on /systems/custom-crm. It opens on
// published prices from other companies (named in the intro) so there is a result
// to read at once; the visitor replaces them. Nothing is sent or saved.

type Text = {
  title: string;
  intro: string;
  buyTitle: string;
  buildTitle: string;
  fields: Record<CrmField, string>;
  resultLabel: string;
  buy: string;
  build: string;
  retyping: (v: string) => string;
  buyWins: (diff: string) => string;
  buildWins: (diff: string) => string;
  same: string;
  breakEven: (n: string) => string;
  breakEvenNow: string;
  caveat: string;
  cta: string;
  numberLocale: string;
};

const TEXT: Record<string, Text> = {
  en: {
    title: "CRM: buy or build over three years",
    intro:
      "The boxes start with published prices in US dollars: Salesforce Pro Suite, and the top of SolGuruz's range for a first custom version. Replace them with your own quotes, in any one currency. Nothing is sent or saved.",
    buyTitle: "Ready-made CRM",
    buildTitle: "Custom CRM",
    fields: {
      seats: "Users",
      seatPrice: "Price per user, per month",
      setup: "Setup and onboarding, once",
      hours: "Hours of retyping per week it would not remove",
      hourCost: "Cost of one hour of work",
      build: "First version",
      maintenance: "Maintenance per year, in % of the first version",
      hosting: "Hosting per month",
    },
    resultLabel: "Over three years",
    buy: "Ready-made CRM",
    build: "Custom CRM",
    retyping: (v) => `Of which retyping: ${v}`,
    buyWins: (d) => `On these numbers, buying costs ${d} less. Start with a ready-made CRM.`,
    buildWins: (d) => `On these numbers, building costs ${d} less. It is worth testing with a demo.`,
    same: "On these numbers, both cost the same.",
    breakEven: (n) => `Building costs no more from about ${n} users.`,
    breakEvenNow: "Building costs no more whatever the number of users.",
    caveat: "The calculation leaves out the time your team spends adapting to either one.",
    cta: "Get a fixed price after a working demo",
    numberLocale: "en-GB",
  },
  fr: {
    title: "CRM : acheter ou développer, sur trois ans",
    intro:
      "Les cases partent de prix publiés en dollars : Salesforce Pro Suite, et le haut de la fourchette de SolGuruz pour une première version sur mesure. Remplacez-les par vos devis, dans une seule devise. Rien n'est envoyé ni enregistré.",
    buyTitle: "CRM standard",
    buildTitle: "CRM sur mesure",
    fields: {
      seats: "Utilisateurs",
      seatPrice: "Prix par utilisateur et par mois",
      setup: "Paramétrage et mise en route, une fois",
      hours: "Heures de ressaisie par semaine qu'il ne supprimerait pas",
      hourCost: "Coût d'une heure de travail",
      build: "Première version",
      maintenance: "Maintenance par an, en % de la première version",
      hosting: "Hébergement par mois",
    },
    resultLabel: "Sur trois ans",
    buy: "CRM standard",
    build: "CRM sur mesure",
    retyping: (v) => `Dont ressaisie : ${v}`,
    buyWins: (d) => `Avec ces chiffres, acheter coûte ${d} de moins. Commencez par un CRM standard.`,
    buildWins: (d) => `Avec ces chiffres, développer coûte ${d} de moins. Cela vaut un test avec une démo.`,
    same: "Avec ces chiffres, les deux coûtent autant.",
    breakEven: (n) => `Développer ne coûte pas plus cher à partir d'environ ${n} utilisateurs.`,
    breakEvenNow: "Développer ne coûte pas plus cher, quel que soit le nombre d'utilisateurs.",
    caveat: "Le calcul ne compte pas le temps d'adaptation de votre équipe, dans un cas comme dans l'autre.",
    cta: "Obtenir un prix fixe après une démo",
    numberLocale: "fr-FR",
  },
  id: {
    title: "CRM: beli atau bangun, selama tiga tahun",
    intro:
      "Kotak-kotak ini diisi dengan harga publik dalam dolar AS: Salesforce Pro Suite, dan batas atas SolGuruz untuk versi pertama custom. Ganti dengan penawaran Anda, dalam satu mata uang. Tidak ada yang dikirim atau disimpan.",
    buyTitle: "CRM siap pakai",
    buildTitle: "CRM custom",
    fields: {
      seats: "Pengguna",
      seatPrice: "Harga per pengguna, per bulan",
      setup: "Pengaturan dan onboarding, sekali",
      hours: "Jam mengetik ulang per minggu yang tidak dihilangkannya",
      hourCost: "Biaya satu jam kerja",
      build: "Versi pertama",
      maintenance: "Pemeliharaan per tahun, dalam % dari versi pertama",
      hosting: "Hosting per bulan",
    },
    resultLabel: "Selama tiga tahun",
    buy: "CRM siap pakai",
    build: "CRM custom",
    retyping: (v) => `Termasuk mengetik ulang: ${v}`,
    buyWins: (d) => `Dengan angka ini, membeli lebih murah ${d}. Mulailah dengan CRM siap pakai.`,
    buildWins: (d) => `Dengan angka ini, membangun lebih murah ${d}. Layak diuji dengan demo.`,
    same: "Dengan angka ini, biaya keduanya sama.",
    breakEven: (n) => `Membangun tidak lebih mahal mulai dari sekitar ${n} pengguna.`,
    breakEvenNow: "Membangun tidak lebih mahal, berapa pun jumlah penggunanya.",
    caveat: "Perhitungan ini belum memasukkan waktu tim Anda untuk menyesuaikan diri, pada kedua pilihan.",
    cta: "Dapatkan harga tetap setelah demo",
    numberLocale: "id-ID",
  },
};

const INPUT_CLS =
  "w-full h-9 px-2 rounded-lg bg-transparent border border-line-soft text-white text-base font-sans tabular-nums text-right placeholder:text-muted focus:outline-none focus:border-accent";

const BUY: CrmField[] = ["seats", "seatPrice", "setup", "hours", "hourCost"];
const BUILD: CrmField[] = ["build", "maintenance", "hosting"];

export function CrmCostCheck({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [input, setInput] = useState<CrmInputs>(CRM_EXAMPLE);
  const reported = useRef(false);
  const r = useMemo(() => crmCost(input), [input]);
  const fmt = (v: number) => new Intl.NumberFormat(t.numberLocale, { maximumFractionDigits: 0 }).format(v);

  const set = (key: CrmField, value: string) => {
    if (!reported.current) {
      reported.current = true;
      trackEvent("crm_cost_check", { locale });
    }
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const diff = Math.round(r.build) - Math.round(r.buy);

  const group = (title: string, keys: CrmField[]) => (
    <fieldset className="border-0 p-0 m-0 min-w-0">
      <legend className="p-0 mb-2 font-sans font-semibold text-white text-[14px]">{title}</legend>
      <div className="flex flex-col gap-2">
        {keys.map((key) => (
          <label key={key} className="grid grid-cols-[1fr_96px] gap-3 items-center">
            <span className="text-soft text-[14px] leading-snug">{t.fields[key]}</span>
            <input inputMode="decimal" autoComplete="off" value={input[key]} onChange={(e) => set(key, e.target.value)} className={INPUT_CLS} />
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4 sm:mb-6">{t.intro}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
        {group(t.buyTitle, BUY)}
        {group(t.buildTitle, BUILD)}
      </div>

      <div aria-live="polite" className="mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-line-soft">
        <div className="text-muted text-[12px] font-sans mb-2">{t.resultLabel}</div>
        <div className="flex flex-col gap-2 mb-4">
          {([
            [t.buy, r.buy],
            [t.build, r.build],
          ] as const).map(([name, total], i) => (
            <div key={name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-soft text-[14px]">{name}</span>
                <span className="font-sans font-semibold text-white text-[16px] sm:text-[18px] tabular-nums">{fmt(total)}</span>
              </div>
              {i === 0 && r.retyping > 0 && <p className="text-muted text-[12px] leading-snug m-0">{t.retyping(fmt(r.retyping))}</p>}
            </div>
          ))}
        </div>
        <p className="text-white text-[14px] leading-[1.65] mb-1">
          {diff === 0 ? t.same : diff > 0 ? t.buyWins(fmt(diff)) : t.buildWins(fmt(-diff))}
        </p>
        {r.breakEvenSeats !== null && (
          <p className="text-soft text-[14px] leading-[1.65] mb-1">
            {r.breakEvenSeats === 0 ? t.breakEvenNow : t.breakEven(fmt(r.breakEvenSeats))}
          </p>
        )}
        <p className="text-muted text-[12px] leading-snug mb-4">{t.caveat}</p>
        <Link
          href={bookHref("quote", "tool/crm-cost")}
          onClick={() => trackEvent("guide_cta_click", { section: "systems", slug: "custom-crm", locale, place: "calculator" })}
          className="inline-flex items-center gap-2 px-5 h-9 rounded-full bg-accent text-white font-sans font-semibold text-[13px] hover:bg-accent/90 transition-colors"
        >
          {t.cta} <span aria-hidden="true" className="text-[11px] opacity-80">→</span>
        </Link>
      </div>
    </div>
  );
}
