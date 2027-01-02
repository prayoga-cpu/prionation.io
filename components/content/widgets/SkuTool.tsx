"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { SKU_LIMIT, skus, type SkuInput } from "@/lib/content/stock-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Text = {
  title: string; intro: string; fields: Record<keyof SkuInput, string>; hint: string; separator: string; none: string;
  result: (n: number) => string; sku: string; item: string; copy: string; copied: string; failed: string; empty: string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; start: SkuInput;
};
const TEXT: Record<string, Text> = {
  en: {
    title: "SKU generator", intro: "Type your products and options, separated by commas. You get one code for each combination. Nothing is sent or saved.",
    fields: { category: "Category", products: "Products", first: "First option (colour, flavour…)", second: "Second option (size, weight…)" }, hint: "Separate with commas", separator: "Between the parts", none: "Nothing",
    result: (n) => `${n} code${n === 1 ? "" : "s"}`, sku: "SKU", item: "Product", copy: "Copy for Excel", copied: "Copied", failed: "Copy failed", empty: "Type at least one product.",
    limitTitle: `Only the first ${SKU_LIMIT} codes are shown.`, limitBody: "Make the rest by category, and keep the full list in the free stock file. If products change every week, a stock system of your own can create the code and the label when a product is added.", limitFile: "Get the free Excel file",
    caveat: "Once a code is on a label or an invoice, do not change it. Check new codes against the ones you already use.",
    start: { category: "Shirts", products: "Oxford, Linen", first: "Blue, Black, White", second: "S, M, L" },
  },
  fr: {
    title: "Générateur de SKU (références produits)", intro: "Tapez vos produits et leurs options, séparés par des virgules. Vous obtenez une référence par combinaison. Rien n'est envoyé ni enregistré.",
    fields: { category: "Catégorie", products: "Produits", first: "Première option (couleur, goût…)", second: "Deuxième option (taille, poids…)" }, hint: "Séparez par des virgules", separator: "Entre les parties", none: "Rien",
    result: (n) => `${n} référence${n > 1 ? "s" : ""}`, sku: "Référence", item: "Produit", copy: "Copier pour Excel", copied: "Copié", failed: "Copie impossible", empty: "Tapez au moins un produit.",
    limitTitle: `Seules les ${SKU_LIMIT} premières références sont affichées.`, limitBody: "Créez les autres catégorie par catégorie, et gardez la liste complète dans le fichier de stock gratuit. Si vos produits changent chaque semaine, un outil de stock à vous peut créer la référence et l'étiquette à l'ajout d'un produit.", limitFile: "Télécharger le fichier Excel gratuit",
    caveat: "Une fois la référence sur une étiquette ou une facture, ne la changez plus. Comparez les nouvelles avec celles que vous utilisez déjà.",
    start: { category: "Chemises", products: "Oxford, Lin", first: "Bleu, Noir, Blanc", second: "S, M, L" },
  },
  id: {
    title: "Generator SKU", intro: "Ketik produk dan variannya, pisahkan dengan koma. Setiap kombinasi mendapat satu kode. Tidak ada yang dikirim atau disimpan.",
    fields: { category: "Kategori", products: "Produk", first: "Varian pertama (warna, rasa…)", second: "Varian kedua (ukuran, berat…)" }, hint: "Pisahkan dengan koma", separator: "Pemisah", none: "Tanpa pemisah",
    result: (n) => `${n} kode`, sku: "SKU", item: "Produk", copy: "Salin untuk Excel", copied: "Tersalin", failed: "Gagal menyalin", empty: "Ketik minimal satu produk.",
    limitTitle: `Hanya ${SKU_LIMIT} kode pertama yang ditampilkan.`, limitBody: "Buat sisanya per kategori, lalu simpan daftar lengkap di file stok gratis. Kalau produk berubah tiap minggu, sistem stok milik Anda bisa membuat kode dan label saat produk ditambahkan.", limitFile: "Unduh file Excel gratis",
    caveat: "Setelah kode tercetak di label atau invoice, jangan diubah. Bandingkan kode baru dengan yang sudah dipakai.",
    start: { category: "Kemeja", products: "Oxford, Linen", first: "Biru, Hitam, Putih", second: "S, M, L" },
  },
};
const KEYS: (keyof SkuInput)[] = ["category", "products", "first", "second"];

export function SkuTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [input, setInput] = useState(t.start);
  const [separator, setSeparator] = useState("-");
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const used = useRef(false);
  const { total, rows } = skus(input, separator);
  const touch = () => {
    setCopied("idle");
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "sku-generator", locale });
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText([`${t.sku}\t${t.item}`, ...rows.map((r) => `${r.sku}\t${r.label}`)].join("\n"));
      touch();
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {KEYS.map((k) => (
          <label key={k} className="min-w-0">
            <span className="block mb-1 text-muted text-[12px]">{t.fields[k]}</span>
            <input value={input[k]} maxLength={600} placeholder={k === "category" ? undefined : t.hint} onChange={(e) => { touch(); setInput({ ...input, [k]: e.target.value }); }} className={INPUT_CLS} />
          </label>
        ))}
        <label className="w-[150px]">
          <span className="block mb-1 text-muted text-[12px]">{t.separator}</span>
          <select value={separator} onChange={(e) => { touch(); setSeparator(e.target.value); }} className={`${INPUT_CLS} bg-card`}>
            <option value="-">-</option>
            <option value="_">_</option>
            <option value="">{t.none}</option>
          </select>
        </label>
      </div>
      <div className="mt-4 mb-2 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="m-0 font-sans font-semibold text-white text-[14px]">{total ? t.result(total) : t.empty}</p>
        {total > 0 && <button type="button" onClick={copy} className={SMALL_BTN}>{copied === "done" ? t.copied : copied === "failed" ? t.failed : t.copy}</button>}
      </div>
      {rows.length > 0 && (
        <div tabIndex={0} role="region" aria-label={t.title} className="max-h-[320px] overflow-auto rounded-xl border border-line-soft">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="text-left text-muted text-[12px]"><th scope="col" className="px-3 py-2 font-semibold">{t.sku}</th><th scope="col" className="px-3 py-2 font-semibold">{t.item}</th></tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-line-soft"><td className="px-3 py-1.5 font-mono text-white whitespace-nowrap">{r.sku}</td><td className="px-3 py-1.5 text-soft">{r.label}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {total > SKU_LIMIT && <ToolLimit tool="sku-generator" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/stock-inventory-template" />}
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
