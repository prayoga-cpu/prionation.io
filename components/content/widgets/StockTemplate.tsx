"use client";

import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";

// Direct download of the free stock workbook on /systems/custom-inventory-system:
// no e-mail, no form. The files are built by scripts/make-stock-template.py.

const TEXT: Record<string, { file: string; title: string; body: string; button: string; meta: string; more: string }> = {
  en: {
    file: "/templates/stock-template.xlsx",
    title: "Free Excel stock template",
    body: "Three sheets: your items, every movement in and out, and ten questions that tell you when the file is no longer enough. The quantity in stock is calculated for you, and items to reorder are marked.",
    button: "Download the template",
    meta: "Excel file (.xlsx). Also opens in Google Sheets and LibreOffice. No email needed.",
    more: "How the file works",
  },
  fr: {
    file: "/templates/modele-gestion-stock.xlsx",
    title: "Modèle Excel de gestion de stock, gratuit",
    body: "Trois feuilles : vos articles, chaque entrée et sortie, et dix questions qui vous disent quand le fichier ne suffit plus. La quantité en stock se calcule toute seule, et les articles à commander sont signalés.",
    button: "Télécharger le modèle",
    meta: "Fichier Excel (.xlsx). S'ouvre aussi dans Google Sheets et LibreOffice. Sans e-mail.",
    more: "Comment le fichier fonctionne",
  },
  id: {
    file: "/templates/template-stok-barang.xlsx",
    title: "Template Excel stok barang, gratis",
    body: "Tiga sheet: daftar barang, setiap barang masuk dan keluar, dan sepuluh pertanyaan yang memberi tahu kapan file ini tidak cukup lagi. Jumlah stok dihitung otomatis, dan barang yang perlu dipesan diberi tanda.",
    button: "Unduh template",
    meta: "File Excel (.xlsx). Bisa juga dibuka di Google Sheets dan LibreOffice. Tanpa email.",
    more: "Cara kerja file ini",
  },
};

export function StockTemplate({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4">{t.body}</p>
      <a
        href={t.file}
        download
        onClick={() => trackEvent("template_download", { template: "stock-inventory-template", locale })}
        className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors"
      >
        {t.button} <span aria-hidden="true" className="text-[12px] opacity-80">↓</span>
      </a>
      <p className="text-muted text-[12px] leading-snug mt-3 mb-0">{t.meta}{" "}
        <Link href="/templates/stock-inventory-template" className="text-soft underline underline-offset-2 decoration-line-soft hover:text-white">{t.more}</Link>
      </p>
    </div>
  );
}
