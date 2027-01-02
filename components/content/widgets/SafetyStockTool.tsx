"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { SERVICE, STOCK_LIMIT, reorder, type ServiceLevel, type StockItem, type StockMode } from "@/lib/content/stock-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Field = "daily" | "peak" | "lead" | "leadMax" | "stock";
type Text = {
  title: string; intro: string; method: string; modes: Record<StockMode, string>; service: string;
  fields: Record<Field, string>; deviation: string; product: string;
  safety: string; point: string; now: string; later: (days: number) => string; check: string;
  add: string; remove: string; count: (n: number) => string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; numberLocale: string; start: [string, string];
};

const TEXT: Record<string, Text> = {
  en: {
    title: "Safety stock and reorder point", intro: "The products are examples. Type yours, in units and days. Nothing is sent or saved.",
    method: "Method", modes: { peak: "Peak sales and longest delay (simple)", service: "Service level (normal distribution)" }, service: "Service level",
    fields: { daily: "Sales per day", peak: "Best day", lead: "Usual delivery, days", leadMax: "Longest delivery, days", stock: "In stock now" }, deviation: "Standard deviation per day", product: "Product",
    safety: "Safety stock", point: "Order when you reach", now: "Order now", later: (d) => `Order in about ${d} day${d === 1 ? "" : "s"}`, check: "Check the line: the best day and the longest delivery cannot be lower than the usual ones.",
    add: "Add a product", remove: "Remove", count: (n) => `${n} of ${STOCK_LIMIT} products`,
    limitTitle: `That is the limit here: ${STOCK_LIMIT} products.`, limitBody: "For a full list with movements and a reorder alert, take the free Excel file. If sales come from a till or a shop, a stock system of your own can update the numbers after each one.", limitFile: "Get the free Excel file",
    caveat: "The result is only as good as the sales you type. Leave out days when you were out of stock.", numberLocale: "en-GB", start: ["Coffee beans, 1 kg", "Gift box"],
  },
  fr: {
    title: "Stock de sécurité et point de commande", intro: "Les produits sont des exemples. Tapez les vôtres, en unités et en jours. Rien n'est envoyé ni enregistré.",
    method: "Méthode", modes: { peak: "Plus forte vente et plus long délai (simple)", service: "Taux de service (loi normale)" }, service: "Taux de service",
    fields: { daily: "Ventes par jour", peak: "Meilleur jour", lead: "Délai habituel, jours", leadMax: "Délai le plus long, jours", stock: "En stock" }, deviation: "Écart type par jour", product: "Produit",
    safety: "Stock de sécurité", point: "Commander à", now: "Commandez maintenant", later: (d) => `À commander dans ${d} jour${d > 1 ? "s" : ""} environ`, check: "Vérifiez la ligne : le meilleur jour et le délai le plus long ne peuvent pas être sous les valeurs habituelles.",
    add: "Ajouter un produit", remove: "Retirer", count: (n) => `${n} produits sur ${STOCK_LIMIT}`,
    limitTitle: `C'est la limite ici : ${STOCK_LIMIT} produits.`, limitBody: "Pour une liste complète avec les mouvements et une alerte, prenez le fichier Excel gratuit. Si vos ventes viennent d'une caisse ou d'une boutique, un outil de stock à vous peut mettre les chiffres à jour après chacune.", limitFile: "Télécharger le fichier Excel gratuit",
    caveat: "Le résultat vaut ce que valent les ventes saisies. Ne comptez pas les jours de rupture.", numberLocale: "fr-FR", start: ["Café en grains, 1 kg", "Coffret cadeau"],
  },
  id: {
    title: "Safety stock dan reorder point", intro: "Produknya hanya contoh. Isi dengan produk Anda, dalam unit dan hari. Tidak ada yang dikirim atau disimpan.",
    method: "Metode", modes: { peak: "Penjualan tertinggi dan lead time terlama (sederhana)", service: "Service level (distribusi normal)" }, service: "Service level",
    fields: { daily: "Penjualan per hari", peak: "Hari terlaris", lead: "Lead time biasa, hari", leadMax: "Lead time terlama, hari", stock: "Stok sekarang" }, deviation: "Standar deviasi per hari", product: "Produk",
    safety: "Safety stock", point: "Pesan saat stok", now: "Pesan sekarang", later: (d) => `Pesan sekitar ${d} hari lagi`, check: "Periksa baris ini: hari terlaris dan lead time terlama tidak boleh di bawah angka biasa.",
    add: "Tambah produk", remove: "Hapus", count: (n) => `${n} dari ${STOCK_LIMIT} produk`,
    limitTitle: `Batas di sini ${STOCK_LIMIT} produk.`, limitBody: "Untuk daftar lengkap dengan mutasi dan peringatan stok, pakai file Excel gratis. Kalau penjualan berasal dari kasir atau toko online, sistem stok milik Anda bisa memperbarui angkanya setiap kali terjual.", limitFile: "Unduh file Excel gratis",
    caveat: "Hasilnya sebaik data penjualan yang diisi. Jangan hitung hari saat stok kosong.", numberLocale: "id-ID", start: ["Biji kopi 1 kg", "Kotak hadiah"],
  },
};

const START: Omit<StockItem, "name">[] = [
  { daily: "12", peak: "20", lead: "5", leadMax: "8", stock: "140" },
  { daily: "4", peak: "7", lead: "10", leadMax: "14", stock: "150" },
];
const EMPTY: StockItem = { name: "", daily: "", peak: "", lead: "", leadMax: "", stock: "" };

export function SafetyStockTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [mode, setMode] = useState<StockMode>("peak");
  const [level, setLevel] = useState<ServiceLevel>("95");
  const [items, setItems] = useState<StockItem[]>(START.map((s, i) => ({ ...s, name: t.start[i] })));
  const used = useRef(false);
  const units = (v: number) => new Intl.NumberFormat(t.numberLocale).format(v);
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "safety-stock-calculator", locale });
  };
  const edit = (i: number, patch: Partial<StockItem>) => {
    touch();
    setItems((all) => all.map((p, n) => (n === i ? { ...p, ...patch } : p)));
  };
  const fields: Field[] = mode === "peak" ? ["daily", "peak", "lead", "leadMax", "stock"] : ["daily", "peak", "lead", "stock"];

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="min-w-0 flex-1 basis-[260px]">
          <span className="block mb-1 text-muted text-[12px]">{t.method}</span>
          <select value={mode} onChange={(e) => { touch(); setMode(e.target.value as StockMode); }} className={`${INPUT_CLS} bg-card`}>
            {(["peak", "service"] as const).map((m) => <option key={m} value={m}>{t.modes[m]}</option>)}
          </select>
        </label>
        {mode === "service" && (
          <label className="w-[130px]">
            <span className="block mb-1 text-muted text-[12px]">{t.service}</span>
            <select value={level} onChange={(e) => setLevel(e.target.value as ServiceLevel)} className={`${INPUT_CLS} bg-card`}>
              {Object.keys(SERVICE).sort().map((l) => <option key={l} value={l}>{l} %</option>)}
            </select>
          </label>
        )}
      </div>
      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {items.map((p, i) => {
          const r = reorder(p, mode, level);
          const filled = p.daily !== "" && p.peak !== "" && p.lead !== "" && (mode === "service" || p.leadMax !== "");
          return (
            <li key={i} className="rounded-xl border border-line-soft p-3">
              <div className="flex items-end gap-2">
                <label className="flex-1 min-w-0">
                  <span className="block mb-1 text-muted text-[12px]">{t.product} {i + 1}</span>
                  <input value={p.name} maxLength={60} onChange={(e) => edit(i, { name: e.target.value })} className={INPUT_CLS} />
                </label>
                {items.length > 1 && (
                  <button type="button" onClick={() => setItems(items.filter((_, n) => n !== i))} aria-label={`${t.remove} ${p.name || i + 1}`} className={SMALL_BTN}>{t.remove}</button>
                )}
              </div>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2">
                {fields.map((k) => (
                  <label key={k} className="min-w-0 flex flex-col justify-end">
                    <span className="block mb-1 text-muted text-[12px] leading-tight">{k === "peak" && mode === "service" ? t.deviation : t.fields[k]}</span>
                    <input inputMode="decimal" autoComplete="off" value={p[k]} onChange={(e) => edit(i, { [k]: e.target.value })} className={`${INPUT_CLS} text-right`} />
                  </label>
                ))}
              </div>
              <div aria-live="polite" className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[14px] text-soft">
                {r ? (
                  <>
                    <span>{t.safety} <span className="text-white tabular-nums">{units(r.safety)}</span></span>
                    <span>{t.point} <strong className="text-white tabular-nums">{units(r.point)}</strong></span>
                    {(r.orderNow || r.days !== null) && <span className={`text-[12px] ${r.orderNow ? "text-amber-300" : "text-emerald-400"}`}>{r.orderNow ? t.now : t.later(r.days!)}</span>}
                  </>
                ) : filled ? <span className="text-[12px] text-amber-300">{t.check}</span> : null}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={items.length >= STOCK_LIMIT} onClick={() => { touch(); setItems([...items, EMPTY]); }} className={SMALL_BTN}>{t.add}</button>
        <span className="text-muted text-[12px]">{t.count(items.length)}</span>
      </div>
      {items.length >= STOCK_LIMIT && <ToolLimit tool="safety-stock-calculator" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/stock-inventory-template" />}
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
