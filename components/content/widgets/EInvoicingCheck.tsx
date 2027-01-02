"use client";

import { bookHref } from "@/lib/content/next-step";
import { useRef, useState } from "react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/analytics/events";
import { eInvoicingFindings, type Country, type Customers, type Finding, type Size } from "@/lib/content/e-invoicing";

// "When does it apply to you?" on /guides/e-invoicing-2027: three questions, then
// the dates for that company. Nothing is sent or saved.

type Text = {
  title: string;
  intro: string;
  choose: string;
  country: string;
  countries: Record<Country, string>;
  size: string;
  sizes: Record<"fr" | "de", Record<Size, string>>;
  customers: string;
  customerTypes: Record<Customers, string>;
  result: string;
  findings: Record<Finding, string>;
  note: string;
  cta: string;
};

const TEXT: Record<string, Text> = {
  en: {
    title: "When does it apply to you?",
    intro: "Three questions about the company that sends the invoices. Nothing is sent or saved.",
    choose: "Choose",
    country: "Where is the company established?",
    countries: { fr: "France", de: "Germany", other: "Another country" },
    size: "How big is it?",
    sizes: {
      fr: { small: "Small, medium or micro company", large: "Larger company" },
      de: { small: "Up to €800,000 turnover last year", large: "Above €800,000 turnover last year" },
    },
    customers: "Who do you invoice?",
    customerTypes: { business: "Companies in the same country", other: "Consumers, or customers abroad", both: "Both" },
    result: "For your company",
    findings: {
      notConcerned: "The French and German obligations cover companies established there. Selling to them from another country does not make you issue their e-invoices. If you own a company in France or Germany, choose that country: that company is concerned.",
      frReceive: "Since 1 September 2026: you must be able to receive e-invoices from your French suppliers, through an approved platform.",
      frIssueSmall: "From 1 September 2027: you must issue e-invoices to other French companies, through an approved platform.",
      frIssueLarge: "Since 1 September 2026: you must issue e-invoices to other French companies, through an approved platform.",
      frReportSmall: "From 1 September 2027: for consumers and customers abroad, you send the transaction data to the tax office instead (e-reporting).",
      frReportLarge: "Since 1 September 2026: for consumers and customers abroad, you send the transaction data to the tax office instead (e-reporting).",
      deReceive: "Since 1 January 2025: you must be able to receive e-invoices from German companies.",
      deIssueLarge: "From 1 January 2027: you must issue e-invoices to other German companies.",
      deIssueSmall: "From 2028: you must issue e-invoices to other German companies.",
      deNotCovered: "Sales to consumers and to customers abroad are not covered for now.",
    },
    note: "General information, read on official pages on 30 December 2026. Some sales are exempt from VAT and follow other rules: check your case with your accountant.",
    cta: "Connect your orders to your invoices",
  },
  fr: {
    title: "À partir de quand êtes-vous concerné ?",
    intro: "Trois questions sur l'entreprise qui émet les factures. Rien n'est envoyé ni enregistré.",
    choose: "Choisir",
    country: "Où l'entreprise est-elle établie ?",
    countries: { fr: "France", de: "Allemagne", other: "Un autre pays" },
    size: "Quelle est sa taille ?",
    sizes: {
      fr: { small: "PME ou micro-entreprise", large: "ETI ou grande entreprise" },
      de: { small: "Jusqu'à 800 000 € de chiffre d'affaires l'an dernier", large: "Plus de 800 000 € de chiffre d'affaires l'an dernier" },
    },
    customers: "Qui facturez-vous ?",
    customerTypes: { business: "Des entreprises du même pays", other: "Des particuliers, ou des clients à l'étranger", both: "Les deux" },
    result: "Pour votre entreprise",
    findings: {
      notConcerned: "Les obligations française et allemande visent les entreprises établies dans ces pays. Vendre depuis un autre pays ne vous oblige pas à émettre leurs factures électroniques. Si vous possédez une société en France ou en Allemagne, choisissez ce pays : c'est elle qui est concernée.",
      frReceive: "Depuis le 1er septembre 2026 : vous devez pouvoir recevoir les factures électroniques de vos fournisseurs français, par une plateforme agréée.",
      frIssueSmall: "À partir du 1er septembre 2027 : vous devez émettre des factures électroniques vers les autres entreprises françaises, par une plateforme agréée.",
      frIssueLarge: "Depuis le 1er septembre 2026 : vous devez émettre des factures électroniques vers les autres entreprises françaises, par une plateforme agréée.",
      frReportSmall: "À partir du 1er septembre 2027 : pour les particuliers et les clients à l'étranger, vous transmettez les données de transaction à l'administration (e-reporting).",
      frReportLarge: "Depuis le 1er septembre 2026 : pour les particuliers et les clients à l'étranger, vous transmettez les données de transaction à l'administration (e-reporting).",
      deReceive: "Depuis le 1er janvier 2025 : vous devez pouvoir recevoir les factures électroniques des entreprises allemandes.",
      deIssueLarge: "À partir du 1er janvier 2027 : vous devez émettre des factures électroniques vers les autres entreprises allemandes.",
      deIssueSmall: "À partir de 2028 : vous devez émettre des factures électroniques vers les autres entreprises allemandes.",
      deNotCovered: "Les ventes aux particuliers et aux clients à l'étranger ne sont pas concernées pour l'instant.",
    },
    note: "Information générale, lue sur des pages officielles le 30 décembre 2026. Certaines ventes exonérées de TVA suivent d'autres règles : vérifiez votre cas avec votre expert-comptable.",
    cta: "Relier vos commandes à vos factures",
  },
  id: {
    title: "Kapan aturan ini berlaku untuk Anda?",
    intro: "Tiga pertanyaan tentang perusahaan yang menerbitkan faktur. Tidak ada yang dikirim atau disimpan.",
    choose: "Pilih",
    country: "Di mana perusahaan itu berdiri?",
    countries: { fr: "Prancis", de: "Jerman", other: "Negara lain, termasuk Indonesia" },
    size: "Seberapa besar?",
    sizes: {
      fr: { small: "Perusahaan kecil, menengah, atau mikro", large: "Perusahaan yang lebih besar" },
      de: { small: "Omzet tahun lalu sampai €800.000", large: "Omzet tahun lalu di atas €800.000" },
    },
    customers: "Siapa yang Anda tagih?",
    customerTypes: { business: "Perusahaan di negara yang sama", other: "Konsumen pribadi, atau pelanggan di luar negeri", both: "Keduanya" },
    result: "Untuk perusahaan Anda",
    findings: {
      notConcerned: "Kewajiban Prancis dan Jerman berlaku untuk perusahaan yang berdiri di sana. Menjual dari negara lain tidak mewajibkan Anda menerbitkan faktur elektronik mereka. Jika Anda punya perusahaan di Prancis atau Jerman, pilih negara itu: perusahaan itulah yang terkena.",
      frReceive: "Sejak 1 September 2026: Anda harus bisa menerima faktur elektronik dari pemasok Prancis, lewat platform yang disetujui.",
      frIssueSmall: "Mulai 1 September 2027: Anda wajib menerbitkan faktur elektronik ke perusahaan Prancis lain, lewat platform yang disetujui.",
      frIssueLarge: "Sejak 1 September 2026: Anda wajib menerbitkan faktur elektronik ke perusahaan Prancis lain, lewat platform yang disetujui.",
      frReportSmall: "Mulai 1 September 2027: untuk konsumen pribadi dan pelanggan di luar negeri, Anda mengirim data transaksinya ke kantor pajak (e-reporting).",
      frReportLarge: "Sejak 1 September 2026: untuk konsumen pribadi dan pelanggan di luar negeri, Anda mengirim data transaksinya ke kantor pajak (e-reporting).",
      deReceive: "Sejak 1 Januari 2025: Anda harus bisa menerima faktur elektronik dari perusahaan Jerman.",
      deIssueLarge: "Mulai 1 Januari 2027: Anda wajib menerbitkan faktur elektronik ke perusahaan Jerman lain.",
      deIssueSmall: "Mulai 2028: Anda wajib menerbitkan faktur elektronik ke perusahaan Jerman lain.",
      deNotCovered: "Penjualan ke konsumen pribadi dan ke pelanggan di luar negeri belum terkena untuk saat ini.",
    },
    note: "Informasi umum, dibaca di halaman resmi pada 30 Desember 2026. Penjualan yang bebas PPN mengikuti aturan lain: periksa kasus Anda dengan akuntan.",
    cta: "Hubungkan pesanan dengan faktur Anda",
  },
};

const SELECT_CLS =
  "w-full h-10 px-2 rounded-lg bg-card border border-line-soft text-white text-base font-sans focus:outline-none focus:border-accent";

function Select<V extends string>({ label, value, onChange, options, placeholder }: { label: string; value: V | ""; onChange: (v: V) => void; options: Record<V, string>; placeholder: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-soft text-[14px] leading-snug">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as V)} className={SELECT_CLS}>
        <option value="" disabled>
          {placeholder}
        </option>
        {(Object.keys(options) as V[]).map((k) => (
          <option key={k} value={k}>
            {options[k]}
          </option>
        ))}
      </select>
    </label>
  );
}

export function EInvoicingCheck({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [country, setCountry] = useState<Country | "">("");
  const [size, setSize] = useState<Size | "">("");
  const [customers, setCustomers] = useState<Customers | "">("");
  const reported = useRef(false);

  const findings =
    country === "other" ? eInvoicingFindings("other", "small", "both") : country && size && customers ? eInvoicingFindings(country, size, customers) : [];

  const report = (c: Country | "", s: Size | "", k: Customers | "") => {
    if (reported.current || !(c === "other" || (c && s && k))) return;
    reported.current = true;
    trackEvent("e_invoicing_check", { locale, country: c });
  };

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="font-sans font-bold text-white text-[16px] sm:text-[18px] md:text-[20px] mb-2">{t.title}</h2>
      <p className="text-soft text-[14px] leading-[1.6] mb-4">{t.intro}</p>
      <div className="flex flex-col gap-3">
        <Select
          label={t.country}
          value={country}
          placeholder={t.choose}
          options={t.countries}
          onChange={(v) => {
            setCountry(v);
            setSize(""); // the size question differs by country
            report(v, "", customers);
          }}
        />
        {(country === "fr" || country === "de") && (
          <>
            <Select label={t.size} value={size} placeholder={t.choose} options={t.sizes[country]} onChange={(v) => { setSize(v); report(country, v, customers); }} />
            <Select label={t.customers} value={customers} placeholder={t.choose} options={t.customerTypes} onChange={(v) => { setCustomers(v); report(country, size, v); }} />
          </>
        )}
      </div>
      <div aria-live="polite">
        {findings.length > 0 && (
          <div className="mt-5 pt-5 border-t border-line-soft">
            <div className="text-muted text-[12px] font-sans mb-2">{t.result}</div>
            <ul className="list-disc pl-5 m-0 mb-3 flex flex-col gap-2 text-white text-[14px] leading-[1.6]">
              {findings.map((f) => (
                <li key={f}>{t.findings[f]}</li>
              ))}
            </ul>
            <p className="text-muted text-[12px] leading-[1.5] mb-4">{t.note}</p>
            {country !== "other" && (
              <Link
                href={bookHref("quote", "tool/e-invoicing-check")}
                onClick={() => trackEvent("guide_cta_click", { section: "guides", slug: "e-invoicing-2027", locale, place: "check" })}
                className="inline-flex items-center gap-2 px-5 h-9 rounded-full bg-accent text-white font-sans font-semibold text-[13px] hover:bg-accent/90 transition-colors"
              >
                {t.cta} <span aria-hidden="true" className="text-[11px] opacity-80">→</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
