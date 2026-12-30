import previews from "@/lib/content/template-previews.json";
import { TrackedDownload } from "./TrackedDownload";

// Free workbook on /templates/<slug>: the button first, then what is inside.
// No e-mail, no form. The files and the preview rows come from the same script
// (scripts/make-templates.py), so the table shows what the file really holds.

type Preview = { file: string; sheets: string[]; title: string; head: string[]; rows: string[][]; statusCol: number };

const TEXT: Record<string, { title: string; button: string; meta: string; sheets: string; example: string }> = {
  en: {
    title: "Download the Excel file",
    button: "Download, free",
    meta: "Excel file (.xlsx). Also opens in Google Sheets and LibreOffice. No email needed.",
    sheets: "Sheets",
    example: "The example rows in the file. Type over them.",
  },
  fr: {
    title: "Télécharger le fichier Excel",
    button: "Télécharger, gratuit",
    meta: "Fichier Excel (.xlsx). S'ouvre aussi dans Google Sheets et LibreOffice. Sans e-mail.",
    sheets: "Feuilles",
    example: "Les lignes d'exemple du fichier, à remplacer par les vôtres.",
  },
  id: {
    title: "Unduh file Excel",
    button: "Unduh gratis",
    meta: "File Excel (.xlsx). Bisa juga dibuka di Google Sheets dan LibreOffice. Tanpa email.",
    sheets: "Sheet",
    example: "Baris contoh di dalam file. Ganti dengan data Anda.",
  },
};

export function TemplateDownload({ slug, locale }: { slug: string; locale: string }) {
  const byLocale = (previews as Record<string, Record<string, Preview>>)[slug];
  const p = byLocale?.[locale] ?? byLocale?.en;
  if (!p) return null;
  const t = TEXT[locale] ?? TEXT.en;
  return (
    <section aria-label={t.title} className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <TrackedDownload
          href={p.file}
          params={{ template: slug, locale }}
          className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors"
        >
          {t.button} <span aria-hidden="true" className="text-[12px] opacity-80">↓</span>
        </TrackedDownload>
        <p className="text-muted text-[12px] leading-snug m-0 basis-[220px] grow">{t.meta}</p>
      </div>

      {/* Scrolls inside its own box so a wide sheet never widens the page. */}
      <div className="mt-4 sm:mt-5 overflow-x-auto rounded-xl border border-line-soft" tabIndex={0} role="group" aria-label={p.title}>
        <table className="w-full text-left text-[12px] sm:text-[13px] leading-[1.4]">
          <thead>
            <tr className="bg-white/5">
              {p.head.map((h, i) => (
                <th key={i} scope="col" className="px-2.5 py-2 font-semibold text-white whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {p.rows.map((row, ri) => (
              <tr key={ri} className="border-t border-line-soft">
                {row.map((cell, ci) => (
                  <td key={ci} className={`px-2.5 py-2 whitespace-nowrap ${ci === p.statusCol ? "text-white font-medium" : "text-soft"}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted text-[12px] leading-snug mt-2 mb-0">
        {t.example} {t.sheets}{locale === "fr" ? " " : ""}: {p.sheets.join(", ")}.
      </p>
    </section>
  );
}
