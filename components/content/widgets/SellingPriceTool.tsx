"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { PRICE_LIMIT, hourWithOverheads, priceOf, type PriceSettings, type PriceStatus, type Product } from "@/lib/content/free-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Text = {
  title: string; intro: string; costs: string;
  settings: Record<keyof PriceSettings, string>;
  hourLine: (v: string) => string;
  product: string; name: string; materials: string; minutes: string; price: string;
  cost: string; charge: string; status: Record<PriceStatus, string>;
  add: string; remove: string; count: (n: number) => string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; numberLocale: string;
  start: { settings: PriceSettings; products: Product[] };
};

const TEXT: Record<string, Text> = {
  en: {
    title: "Selling price calculator", intro: "The numbers are an example. Replace them with yours, in any one currency, before sales tax. Nothing is sent or saved.",
    costs: "Your costs",
    settings: { hour: "Cost of one hour of work", overheads: "Overheads per month", hours: "Hours you sell or produce per month", margin: "Margin you want, in %" },
    hourLine: (v) => `One hour of work really costs you ${v}, overheads included.`,
    product: "Product", name: "Name", materials: "Materials", minutes: "Minutes", price: "Price today",
    cost: "Full cost", charge: "Price to charge",
    status: { none: "Type your price today to see your real margin.", loss: "Sold at a loss", low: "Below the margin you want", ok: "Margin reached" },
    add: "Add a product", remove: "Remove", count: (n) => `${n} of ${PRICE_LIMIT} products`,
    limitTitle: `That is the limit here: ${PRICE_LIMIT} products.`, limitBody: "For up to 100 products with tax, card fees and a price list to print, take the free Excel file. If prices change with every order, a tool of your own can work them out.", limitFile: "Get the free Excel file",
    caveat: "Sales tax and card fees are left out. Compare with your competitors before you change a price.", numberLocale: "en-GB",
    start: { settings: { hour: "22", overheads: "3200", hours: "320", margin: "35" }, products: [{ name: "Oak shelf", materials: "18", minutes: "45", price: "72" }, { name: "Picture frame", materials: "6", minutes: "25", price: "18" }] },
  },
  fr: {
    title: "Calculateur de prix de vente", intro: "Les chiffres sont un exemple. Remplacez-les par les vôtres, hors taxes et dans une seule devise. Rien n'est envoyé ni enregistré.",
    costs: "Vos coûts",
    settings: { hour: "Coût d'une heure de travail", overheads: "Frais généraux par mois", hours: "Heures vendues ou produites par mois", margin: "Marge voulue, en % du prix" },
    hourLine: (v) => `Une heure de travail vous coûte en réalité ${v}, frais généraux compris.`,
    product: "Produit", name: "Nom", materials: "Matières", minutes: "Minutes", price: "Prix actuel",
    cost: "Coût de revient", charge: "Prix conseillé",
    status: { none: "Tapez votre prix actuel pour voir votre marge réelle.", loss: "Vendu à perte", low: "Sous la marge voulue", ok: "Marge atteinte" },
    add: "Ajouter un produit", remove: "Retirer", count: (n) => `${n} produits sur ${PRICE_LIMIT}`,
    limitTitle: `C'est la limite ici : ${PRICE_LIMIT} produits.`, limitBody: "Pour 100 produits avec la TVA, la commission de carte et une liste de prix à imprimer, prenez le fichier Excel gratuit. Si vos prix changent à chaque commande, un outil à vous peut les calculer.", limitFile: "Télécharger le fichier Excel gratuit",
    caveat: "La TVA et la commission de carte ne sont pas comptées. Comparez avec vos concurrents avant de changer un prix.", numberLocale: "fr-FR",
    start: { settings: { hour: "22", overheads: "3200", hours: "320", margin: "35" }, products: [{ name: "Étagère en chêne", materials: "18", minutes: "45", price: "72" }, { name: "Cadre photo", materials: "6", minutes: "25", price: "18" }] },
  },
  id: {
    title: "Kalkulator harga jual", intro: "Angkanya hanya contoh. Ganti dengan angka Anda, sebelum pajak dan dalam satu mata uang. Tidak ada yang dikirim atau disimpan.",
    costs: "Biaya Anda",
    settings: { hour: "Biaya satu jam kerja", overheads: "Biaya overhead per bulan", hours: "Jam produktif per bulan", margin: "Margin yang diinginkan, dalam %" },
    hourLine: (v) => `Satu jam kerja sebenarnya berbiaya ${v}, termasuk overhead.`,
    product: "Produk", name: "Nama", materials: "Bahan", minutes: "Menit kerja", price: "Harga kini",
    cost: "HPP", charge: "Harga yang disarankan",
    status: { none: "Isi harga sekarang untuk melihat margin sebenarnya.", loss: "Dijual rugi", low: "Di bawah margin yang diinginkan", ok: "Margin tercapai" },
    add: "Tambah produk", remove: "Hapus", count: (n) => `${n} dari ${PRICE_LIMIT} produk`,
    limitTitle: `Batas di sini ${PRICE_LIMIT} produk.`, limitBody: "Untuk 100 produk dengan PPN, biaya kartu, dan daftar harga siap cetak, pakai file Excel gratis. Kalau harga berubah di setiap pesanan, alat milik Anda sendiri bisa menghitungnya.", limitFile: "Unduh file Excel gratis",
    caveat: "Pajak dan biaya kartu belum dihitung. Bandingkan dengan pesaing sebelum mengubah harga.", numberLocale: "id-ID",
    start: { settings: { hour: "110.000", overheads: "16.000.000", hours: "320", margin: "35" }, products: [{ name: "Rak jati", materials: "90.000", minutes: "45", price: "360.000" }, { name: "Bingkai foto", materials: "30.000", minutes: "25", price: "90.000" }] },
  },
};

const COLOR: Record<PriceStatus, string> = { none: "text-muted", loss: "text-red-400", low: "text-amber-300", ok: "text-emerald-400" };
const SETTINGS: (keyof PriceSettings)[] = ["hour", "overheads", "hours", "margin"];
const FIELDS = ["materials", "minutes", "price"] as const;

export function SellingPriceTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [settings, setSettings] = useState(t.start.settings);
  const [products, setProducts] = useState(t.start.products);
  const used = useRef(false);
  const money = (v: number) => new Intl.NumberFormat(t.numberLocale, { maximumFractionDigits: v < 1000 ? 2 : 0 }).format(v);
  const pct = (v: number) => new Intl.NumberFormat(t.numberLocale, { style: "percent", maximumFractionDigits: 0 }).format(v);
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "selling-price-calculator", locale });
  };
  const edit = (i: number, patch: Partial<Product>) => {
    touch();
    setProducts((all) => all.map((p, n) => (n === i ? { ...p, ...patch } : p)));
  };

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>

      <fieldset className="border-0 p-0 m-0 min-w-0">
        <legend className="p-0 mb-2 font-sans font-semibold text-white text-[14px]">{t.costs}</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-x-6">
          {SETTINGS.map((k) => (
            <label key={k} className="grid grid-cols-[1fr_116px] gap-3 items-center">
              <span className="text-soft text-[14px] leading-snug">{t.settings[k]}</span>
              <input inputMode="decimal" autoComplete="off" value={settings[k]} onChange={(e) => { touch(); setSettings({ ...settings, [k]: e.target.value }); }} className={`${INPUT_CLS} text-right`} />
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-3 mb-4 text-muted text-[12px] leading-snug">{t.hourLine(money(hourWithOverheads(settings)))}</p>

      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {products.map((p, i) => {
          const r = priceOf(p, settings);
          return (
            <li key={i} className="rounded-xl border border-line-soft p-3">
              <div className="flex items-end gap-2">
                <label className="flex-1 min-w-0">
                  <span className="block mb-1 text-muted text-[12px]">{t.product} {i + 1}</span>
                  <input value={p.name} maxLength={60} aria-label={`${t.name} ${i + 1}`} onChange={(e) => edit(i, { name: e.target.value })} className={INPUT_CLS} />
                </label>
                {products.length > 1 && (
                  <button type="button" onClick={() => setProducts(products.filter((_, n) => n !== i))} aria-label={`${t.remove} ${p.name || i + 1}`} className={SMALL_BTN}>{t.remove}</button>
                )}
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {FIELDS.map((k) => (
                  <label key={k} className="min-w-0">
                    <span className="block mb-1 text-muted text-[12px] truncate">{t[k]}</span>
                    <input inputMode="decimal" autoComplete="off" value={p[k]} onChange={(e) => edit(i, { [k]: e.target.value })} className={`${INPUT_CLS} text-right`} />
                  </label>
                ))}
              </div>
              {r && (
                <div aria-live="polite" className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[14px] text-soft">
                  <span>{t.cost} <span className="text-white tabular-nums">{money(r.cost)}</span></span>
                  {r.charge !== null && <span>{t.charge} <strong className="text-white tabular-nums">{money(r.charge)}</strong></span>}
                  <span className={`text-[12px] ${COLOR[r.status]}`}>{t.status[r.status]}{r.margin !== null && ` (${pct(r.margin)})`}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={products.length >= PRICE_LIMIT} onClick={() => { touch(); setProducts([...products, { name: "", materials: "", minutes: "", price: "" }]); }} className={SMALL_BTN}>{t.add}</button>
        <span className="text-muted text-[12px]">{t.count(products.length)}</span>
      </div>
      {products.length >= PRICE_LIMIT && <ToolLimit tool="selling-price-calculator" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/price-calculator-template" />}
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
