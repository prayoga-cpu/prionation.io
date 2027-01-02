"use client";

import { bookHref } from "@/lib/content/next-step";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";

// "Should this spreadsheet become an app?" — eight yes/no questions on the
// Excel-to-web-app guide. The verdict is a rule of thumb (count of "yes"), not
// a quote: 0–2 keep the sheet, 3–5 a converter or no-code tool, 6–8 a system
// built around the job. Strings live here because the widget is used on one page.

type Verdict = "keep" | "tool" | "build";
type Text = {
  title: string;
  intro: string;
  yes: string;
  no: string;
  questions: string[];
  resultLabel: string;
  pending: string;
  verdicts: Record<Verdict, { title: string; body: string }>;
  cta: string;
};

const TEXT: Record<string, Text> = {
  en: {
    title: "Should this spreadsheet become an app?",
    intro: "Answer eight questions about one spreadsheet. It takes a minute and nothing is sent or saved.",
    yes: "Yes",
    no: "No",
    questions: [
      "Do three or more people edit it?",
      "Do people ever save over each other's changes?",
      "Does it hold rules that must never be broken (stock, prices, approvals)?",
      "Is the same information typed in more than one place?",
      "Does someone need it on a phone, away from the office?",
      "Should different people see different parts of it?",
      "Does its data get copied by hand into another tool (accounting, invoices, messages)?",
      "Would a day without it stop orders, deliveries or payroll?",
    ],
    resultLabel: "Result",
    pending: "Answer every question to see the result.",
    verdicts: {
      keep: {
        title: "Keep the spreadsheet",
        body: "This sheet is doing a spreadsheet's job. Share it online, protect the formula cells and keep a backup. An app would cost more than it returns.",
      },
      tool: {
        title: "A converter or a no-code tool is enough",
        body: "The sheet is outgrowing Excel, but not by much. An app builder on top of the file, or a no-code database, gives you forms, views and phone access without a custom build.",
      },
      build: {
        title: "This sheet has become a system",
        body: "Several people, rules and other tools depend on it. That is the point where a system built around the job pays for itself. Start by writing one page about what the sheet does.",
      },
    },
    cta: "See it on your own spreadsheet",
  },
  fr: {
    title: "Ce tableur doit-il devenir une application ?",
    intro: "Répondez à huit questions sur un seul tableur. Cela prend une minute et rien n'est envoyé ni enregistré.",
    yes: "Oui",
    no: "Non",
    questions: [
      "Trois personnes ou plus le modifient-elles ?",
      "Arrive-t-il que l'on écrase les modifications d'un collègue ?",
      "Contient-il des règles à ne jamais enfreindre (stock, prix, validations) ?",
      "La même information est-elle saisie à plusieurs endroits ?",
      "Quelqu'un en a-t-il besoin sur un téléphone, hors du bureau ?",
      "Chacun devrait-il n'en voir qu'une partie ?",
      "Ses données sont-elles recopiées à la main dans un autre outil (comptabilité, factures, messages) ?",
      "Une journée sans lui bloquerait-elle les commandes, les livraisons ou la paie ?",
    ],
    resultLabel: "Résultat",
    pending: "Répondez à toutes les questions pour voir le résultat.",
    verdicts: {
      keep: {
        title: "Gardez le tableur",
        body: "Ce fichier fait le travail d'un tableur. Partagez-le en ligne, protégez les cellules de formules et gardez une sauvegarde. Une application coûterait plus qu'elle ne rapporterait.",
      },
      tool: {
        title: "Un convertisseur ou un outil no-code suffit",
        body: "Le fichier commence à dépasser Excel, sans plus. Un outil posé sur le fichier, ou une base de données no-code, donne des formulaires, des vues et l'accès sur téléphone sans développement sur mesure.",
      },
      build: {
        title: "Ce fichier est devenu un système",
        body: "Plusieurs personnes, des règles et d'autres outils en dépendent. C'est le moment où un système construit autour du processus devient rentable. Commencez par écrire une page sur ce que fait le fichier.",
      },
    },
    cta: "Le voir sur votre propre tableur",
  },
  id: {
    title: "Perlukah spreadsheet ini menjadi aplikasi?",
    intro: "Jawab delapan pertanyaan tentang satu spreadsheet. Hanya satu menit dan tidak ada yang dikirim atau disimpan.",
    yes: "Ya",
    no: "Tidak",
    questions: [
      "Apakah tiga orang atau lebih mengeditnya?",
      "Apakah orang pernah saling menimpa perubahan?",
      "Apakah isinya memuat aturan yang tidak boleh dilanggar (stok, harga, persetujuan)?",
      "Apakah informasi yang sama diketik di lebih dari satu tempat?",
      "Apakah ada yang membutuhkannya di ponsel, di luar kantor?",
      "Apakah tiap orang seharusnya hanya melihat sebagian isinya?",
      "Apakah datanya disalin manual ke tool lain (akuntansi, faktur, pesan)?",
      "Apakah sehari tanpanya akan menghentikan pesanan, pengiriman, atau penggajian?",
    ],
    resultLabel: "Hasil",
    pending: "Jawab semua pertanyaan untuk melihat hasilnya.",
    verdicts: {
      keep: {
        title: "Pertahankan spreadsheet",
        body: "File ini mengerjakan tugas spreadsheet. Bagikan secara online, kunci sel formula, dan simpan cadangan. Aplikasi akan lebih mahal daripada manfaatnya.",
      },
      tool: {
        title: "Konverter atau tool no-code sudah cukup",
        body: "File ini mulai melampaui Excel, tetapi belum jauh. Pembuat aplikasi di atas file, atau database no-code, memberi formulir, tampilan, dan akses ponsel tanpa pembuatan custom.",
      },
      build: {
        title: "File ini sudah menjadi sistem",
        body: "Beberapa orang, aturan, dan tool lain bergantung padanya. Di titik inilah sistem yang dibangun di sekitar pekerjaan itu menjadi sepadan. Mulailah dengan menulis satu halaman tentang apa yang dikerjakan file itu.",
      },
    },
    cta: "Lihat pada spreadsheet Anda sendiri",
  },
};

export function sheetVerdict(yesCount: number): Verdict {
  if (yesCount >= 6) return "build";
  if (yesCount >= 3) return "tool";
  return "keep";
}

export function SheetCheck({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => t.questions.map(() => null));
  const done = answers.every((a) => a !== null);
  const yesCount = answers.filter(Boolean).length;
  const verdict = sheetVerdict(yesCount);
  const reported = useRef(false);

  useEffect(() => {
    if (done && !reported.current) {
      reported.current = true;
      trackEvent("sheet_check_result", { verdict, score: yesCount, locale });
    }
  }, [done, verdict, yesCount, locale]);

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4 sm:mb-6">{t.intro}</p>

      <div className="flex flex-col gap-3 sm:gap-4">
        {t.questions.map((q, qi) => (
          <fieldset key={qi} className="border-0 p-0 m-0 flex items-center justify-between gap-3">
            <legend className="sr-only">{q}</legend>
            <span aria-hidden="true" className="text-soft text-[14px] leading-snug">{q}</span>
            <div className="flex gap-2 shrink-0" role="group">
              {[true, false].map((val) => {
                const selected = answers[qi] === val;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setAnswers((a) => a.map((x, i) => (i === qi ? val : x)))}
                    className={`min-w-[52px] h-9 px-3 rounded-lg text-[13px] font-sans transition-colors border ${
                      selected
                        ? "bg-accent border-accent text-white"
                        : "border-line-soft text-soft hover:border-soft hover:text-white"
                    }`}
                  >
                    {val ? t.yes : t.no}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-line-soft">
        <div className="text-muted text-[12px] font-sans mb-1">{t.resultLabel}</div>
        {done ? (
          <>
            <div className="font-sans font-semibold text-white text-[16px] sm:text-[20px] mb-2">{t.verdicts[verdict].title}</div>
            <p className="text-soft text-[14px] leading-[1.65] mb-4">{t.verdicts[verdict].body}</p>
            {verdict !== "keep" && (
              <Link
                href={bookHref("quote", "tool/sheet-check")}
                onClick={() => trackEvent("guide_cta_click", { section: "guides", slug: "sheet-check", locale })}
                className="inline-flex items-center gap-2 px-5 h-9 rounded-full bg-accent text-white font-sans font-semibold text-[13px] hover:bg-accent/90 transition-colors"
              >
                {t.cta} <span aria-hidden="true" className="text-[11px] opacity-80">→</span>
              </Link>
            )}
          </>
        ) : (
          <p className="text-soft text-[14px] leading-[1.65]">{t.pending}</p>
        )}
      </div>
    </div>
  );
}
