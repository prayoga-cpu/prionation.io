import Image from "next/image";
import previews from "@/lib/content/template-previews.json";
import { templateImages } from "@/lib/content/template-images";
import { TrackedDownload } from "./TrackedDownload";

// Free workbook on /templates/<slug>: the button first, then what is inside.
// No e-mail, no form. The pictures are drawn from the files by
// scripts/make-template-images.py. The files and the preview rows come from the same script
// (scripts/make-templates.py), so the table shows what the file really holds.

type Preview = { file: string; sheets: string[]; title: string; head: string[]; rows: string[][]; statusCol: number };

const TEXT: Record<string, { title: string; button: string; meta: string; sheets: string; example: string; picture: (sheet: string, title: string) => string; open: string }> = {
  en: {
    title: "Download the Excel file",
    button: "Download, free",
    meta: "Excel file (.xlsx). Also opens in Google Sheets and LibreOffice. No email needed.",
    sheets: "Sheets",
    example: "The example rows in the file. Type over them.",
    picture: (sheet, title) => `${title}: the ${sheet} sheet in Excel, with example data`,
    open: "View full size",
  },
  fr: {
    title: "Télécharger le fichier Excel",
    button: "Télécharger, gratuit",
    meta: "Fichier Excel (.xlsx). S'ouvre aussi dans Google Sheets et LibreOffice. Sans e-mail.",
    sheets: "Feuilles",
    example: "Les lignes d'exemple du fichier, à remplacer par les vôtres.",
    picture: (sheet, title) => `${title} : la feuille ${sheet} dans Excel, avec des données d'exemple`,
    open: "Voir en grand",
  },
  id: {
    title: "Unduh file Excel",
    button: "Unduh gratis",
    meta: "File Excel (.xlsx). Bisa juga dibuka di Google Sheets dan LibreOffice. Tanpa email.",
    sheets: "Sheet",
    example: "Baris contoh di dalam file. Ganti dengan data Anda.",
    picture: (sheet, title) => `${title}: sheet ${sheet} di Excel, dengan data contoh`,
    open: "Lihat ukuran penuh",
  },
};

export function TemplateDownload({ slug, locale, name }: { slug: string; locale: string; name: string }) {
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

      <div className="mt-4 sm:mt-5 grid gap-3 sm:gap-4">
        {templateImages(slug, locale).map((image) => (
          <figure key={image.src} className="m-0">
            <a href={image.src} aria-label={`${t.open}: ${image.sheet}`} className="block overflow-hidden rounded-xl border border-line-soft">
              <Image
                src={image.src}
                alt={t.picture(image.sheet, name)}
                width={1200}
                height={image.height}
                sizes="(max-width: 640px) 100vw, 760px"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="mt-1.5 text-[12px] leading-snug text-muted">{image.sheet}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
