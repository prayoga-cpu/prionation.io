"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { INVOICE_LINES, formatCurrency, invoiceHtml, invoiceTotals, type InvoiceLine } from "@/lib/content/stock-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Kind = "invoice" | "quote";
type Head = { seller: string; customer: string; number: string; date: string; due: string; currency: string; notes: string };
type Text = {
  title: string; intro: string; kind: Record<Kind, string>; kindLabel: string;
  head: Record<keyof Head, string>; until: string; sellerHint: string; customerHint: string; notesHint: string;
  line: string; label: string; quantity: string; price: string; tax: string; amount: string; net: string; total: string; taxLine: (rate: string) => string;
  add: string; remove: string; count: (n: number) => string; print: string; printHint: string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; numberLocale: string; currency: string; taxRate: string;
  start: [string, string, string][];
};
const TEXT: Record<string, Text> = {
  en: {
    title: "Invoice and quote maker", intro: "Fill in the boxes, then print or save as PDF. No account, no watermark. What you type stays in your browser.",
    kindLabel: "Document", kind: { invoice: "Invoice", quote: "Quote" },
    head: { seller: "Your business", customer: "Customer", number: "Number", date: "Date", due: "Due date", currency: "Currency", notes: "Payment details and notes" }, until: "Valid until",
    sellerHint: "Name, address, tax or company number", customerHint: "Name and address", notesHint: "Bank details, payment terms, thanks",
    line: "Line", label: "Description", quantity: "Quantity", price: "Unit price", tax: "Tax %", amount: "Amount", net: "Subtotal", total: "Total", taxLine: (r) => `Tax ${r}%`,
    add: "Add a line", remove: "Remove", count: (n) => `${n} of ${INVOICE_LINES} lines`, print: "Print or save as PDF", printHint: "In the print window, choose “Save as PDF”.",
    limitTitle: `That is the limit here: ${INVOICE_LINES} lines.`, limitBody: "For longer invoices, take the free Excel file. If you invoice every day, a system of your own can number them, send them and chase late payers.", limitFile: "Get the free Excel file",
    caveat: "You choose the number: this page does not remember the last one. Check what your country requires on an invoice.", numberLocale: "en-GB", currency: "GBP", taxRate: "20",
    start: [["Website maintenance, January", "1", "180"], ["Extra work, hours", "3", "45"]],
  },
  fr: {
    title: "Créer une facture ou un devis", intro: "Remplissez les cases, puis imprimez ou enregistrez en PDF. Sans compte ni filigrane. Ce que vous tapez reste dans votre navigateur.",
    kindLabel: "Document", kind: { invoice: "Facture", quote: "Devis" },
    head: { seller: "Votre entreprise", customer: "Client", number: "Numéro", date: "Date", due: "Échéance", currency: "Devise", notes: "Paiement et mentions" }, until: "Valable jusqu'au",
    sellerHint: "Nom, adresse, SIRET, numéro de TVA", customerHint: "Nom et adresse", notesHint: "IBAN, conditions de paiement, mentions obligatoires",
    line: "Ligne", label: "Désignation", quantity: "Quantité", price: "Prix unitaire HT", tax: "TVA %", amount: "Montant HT", net: "Total HT", total: "Total TTC", taxLine: (r) => `TVA ${r} %`,
    add: "Ajouter une ligne", remove: "Retirer", count: (n) => `${n} lignes sur ${INVOICE_LINES}`, print: "Imprimer ou enregistrer en PDF", printHint: "Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF ».",
    limitTitle: `C'est la limite ici : ${INVOICE_LINES} lignes.`, limitBody: "Pour une facture plus longue, prenez le fichier Excel gratuit. Si vous facturez tous les jours, un outil à vous peut numéroter, envoyer et relancer les retards.", limitFile: "Télécharger le fichier Excel gratuit",
    caveat: "Vous choisissez le numéro : cette page ne retient pas le dernier. Un PDF n'est pas une facture électronique au sens de la réforme.", numberLocale: "fr-FR", currency: "EUR", taxRate: "20",
    start: [["Maintenance du site, janvier", "1", "180"], ["Travaux supplémentaires, heures", "3", "45"]],
  },
  id: {
    title: "Buat invoice atau penawaran", intro: "Isi kotaknya, lalu cetak atau simpan sebagai PDF. Tanpa akun, tanpa watermark. Yang Anda ketik tetap di browser Anda.",
    kindLabel: "Dokumen", kind: { invoice: "Invoice", quote: "Penawaran" },
    head: { seller: "Usaha Anda", customer: "Pelanggan", number: "Nomor", date: "Tanggal", due: "Jatuh tempo", currency: "Mata uang", notes: "Pembayaran dan catatan" }, until: "Berlaku sampai",
    sellerHint: "Nama, alamat, NPWP", customerHint: "Nama dan alamat", notesHint: "Nomor rekening, syarat pembayaran, ucapan terima kasih",
    line: "Baris", label: "Keterangan", quantity: "Jumlah", price: "Harga satuan", tax: "Pajak %", amount: "Total baris", net: "Subtotal", total: "Total", taxLine: (r) => `Pajak ${r}%`,
    add: "Tambah baris", remove: "Hapus", count: (n) => `${n} dari ${INVOICE_LINES} baris`, print: "Cetak atau simpan PDF", printHint: "Di jendela cetak, pilih “Simpan sebagai PDF”.",
    limitTitle: `Batas di sini ${INVOICE_LINES} baris.`, limitBody: "Untuk invoice yang lebih panjang, pakai file Excel gratis. Kalau Anda membuat invoice tiap hari, sistem milik Anda bisa memberi nomor, mengirim, dan menagih yang terlambat.", limitFile: "Unduh file Excel gratis",
    caveat: "Nomor Anda tentukan sendiri: halaman ini tidak mengingat nomor terakhir. Invoice ini bukan faktur pajak.", numberLocale: "id-ID", currency: "IDR", taxRate: "0",
    start: [["Perawatan website, Januari", "1", "1.500.000"], ["Pekerjaan tambahan, jam", "3", "200.000"]],
  },
};
const AREA = `${INPUT_CLS} h-auto py-2 leading-snug`;
const COLUMNS = ["quantity", "price", "tax"] as const;

// Prints from a hidden frame, so only the document is printed and no pop-up opens.
function printHtml(html: string) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  frame.onload = () => {
    const win = frame.contentWindow;
    if (!win) return;
    win.onafterprint = () => setTimeout(() => frame.remove(), 500);
    win.focus();
    win.print();
  };
  frame.srcdoc = html;
  document.body.appendChild(frame);
}

export function InvoiceTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [kind, setKind] = useState<Kind>("invoice");
  const [head, setHead] = useState<Head>({ seller: "", customer: "", number: "", date: "", due: "", currency: t.currency, notes: "" });
  const [lines, setLines] = useState<InvoiceLine[]>(t.start.map(([label, quantity, price]) => ({ label, quantity, price, tax: t.taxRate })));
  const used = useRef(false);
  const currency = head.currency.trim().toUpperCase();
  const money = (n: number) => formatCurrency(n, currency, t.numberLocale);
  const sum = invoiceTotals(lines, currency);
  const rate = (r: number) => new Intl.NumberFormat(t.numberLocale, { maximumFractionDigits: 2 }).format(r);
  const day = (iso: string) => (iso ? new Date(`${iso}T12:00:00`).toLocaleDateString(t.numberLocale, { day: "numeric", month: "long", year: "numeric" }) : "");
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "invoice-generator", locale });
  };
  const set = (k: keyof Head, v: string) => { touch(); setHead((h) => ({ ...h, [k]: v })); };
  const edit = (i: number, patch: Partial<InvoiceLine>) => { touch(); setLines((all) => all.map((l, n) => (n === i ? { ...l, ...patch } : l))); };
  const dueLabel = kind === "quote" ? t.until : t.head.due;
  const totals: [string, string][] = [[t.net, money(sum.net)], ...sum.taxes.map((x): [string, string] => [t.taxLine(rate(x.rate)), money(x.amount)]), [t.total, money(sum.total)]];

  function print() {
    touch();
    trackEvent("tool_print", { tool: "invoice-generator", kind, locale });
    printHtml(invoiceHtml({
      lang: locale, heading: t.kind[kind], number: head.number, numberLabel: t.head.number, seller: head.seller, customer: head.customer, customerLabel: t.head.customer, notes: head.notes,
      dates: [[t.head.date, day(head.date)], [dueLabel, day(head.due)]],
      columns: [t.label, t.quantity, t.price, t.tax, t.amount],
      rows: lines.flatMap((l, i) => (l.label.trim() || sum.amounts[i] > 0 ? [[l.label, l.quantity, l.price, l.tax, money(sum.amounts[i])] as [string, string, string, string, string]] : [])),
      totals,
    }));
  }
  const text = (k: keyof Head, type = "text") => (
    <label className="min-w-0">
      <span className="block mb-1 text-muted text-[12px]">{k === "due" ? dueLabel : t.head[k]}</span>
      <input type={type} value={head[k]} maxLength={k === "currency" ? 3 : 40} onChange={(e) => set(k, e.target.value)} className={`${INPUT_CLS} [color-scheme:dark]`} />
    </label>
  );
  const area = (k: "seller" | "customer" | "notes", hint: string) => (
    <label className="min-w-0">
      <span className="block mb-1 text-muted text-[12px]">{t.head[k]}</span>
      <textarea rows={3} value={head[k]} maxLength={600} placeholder={hint} onChange={(e) => set(k, e.target.value)} className={AREA} />
    </label>
  );

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>
      <div role="group" aria-label={t.kindLabel} className="mb-4 flex gap-2">
        {(["invoice", "quote"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => { touch(); setKind(k); }} className={`${SMALL_BTN} ${kind === k ? "border-accent text-white" : ""}`}>{t.kind[k]}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {area("seller", t.sellerHint)}
        {area("customer", t.customerHint)}
      </div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {text("number")}
        {text("date", "date")}
        {text("due", "date")}
        {text("currency")}
      </div>

      <ul className="list-none p-0 mt-4 mb-0 flex flex-col gap-2">
        {lines.map((l, i) => (
          <li key={i} className="rounded-xl border border-line-soft p-3">
            <div className="flex items-end gap-2">
              <label className="flex-1 min-w-0">
                <span className="block mb-1 text-muted text-[12px]">{t.label} {i + 1}</span>
                <input value={l.label} maxLength={120} onChange={(e) => edit(i, { label: e.target.value })} className={INPUT_CLS} />
              </label>
              {lines.length > 1 && <button type="button" onClick={() => setLines(lines.filter((_, n) => n !== i))} aria-label={`${t.remove} ${t.line} ${i + 1}`} className={SMALL_BTN}>{t.remove}</button>}
            </div>
            <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-2 items-end">
              {COLUMNS.map((k) => (
                <label key={k} className="min-w-0">
                  <span className="block mb-1 text-muted text-[12px] truncate">{t[k]}</span>
                  <input inputMode="decimal" autoComplete="off" value={l[k]} onChange={(e) => edit(i, { [k]: e.target.value })} className={`${INPUT_CLS} text-right`} />
                </label>
              ))}
              <p className="m-0 col-span-3 sm:col-span-1 sm:h-9 flex items-center justify-between sm:justify-end gap-2 text-[14px] text-white tabular-nums"><span className="text-muted text-[12px] sm:sr-only">{t.amount}</span>{money(sum.amounts[i])}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={lines.length >= INVOICE_LINES} onClick={() => { touch(); setLines([...lines, { label: "", quantity: "1", price: "", tax: t.taxRate }]); }} className={SMALL_BTN}>{t.add}</button>
        <span className="text-muted text-[12px]">{t.count(lines.length)}</span>
      </div>
      {lines.length >= INVOICE_LINES && <ToolLimit tool="invoice-generator" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/invoice-template" />}

      <dl aria-live="polite" className="mt-4 mb-4 sm:ml-auto sm:w-[280px] flex flex-col gap-1 text-[14px] text-soft">
        {totals.map(([k, v], i) => (
          <div key={k} className={`flex justify-between gap-4 ${i === totals.length - 1 ? "pt-2 border-t border-line-soft text-white font-semibold text-[16px]" : ""}`}><dt>{k}</dt><dd className="m-0 tabular-nums">{v}</dd></div>
        ))}
      </dl>
      {area("notes", t.notesHint)}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={print} className="inline-flex items-center justify-center min-h-11 px-6 rounded-full bg-accent text-white font-sans font-semibold text-[14px] cursor-pointer hover:bg-accent/90 transition-colors">{t.print}</button>
        <span className="text-muted text-[12px]">{t.printHint}</span>
      </div>
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
