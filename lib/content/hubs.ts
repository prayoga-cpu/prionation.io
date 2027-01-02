// Localized text for the content hubs (/guides, /systems, /showcases, /frameworks,
// /intelligence) and the small UI labels shared by the hub and article views.
//
// Until v3.30.1 the hubs rendered English titles, labels and card text on the
// French and Indonesian URLs too, so /fr/guides and /id/guides were English
// pages with the same <title> as /en/guides. Everything a reader or a search
// engine sees on a hub now comes from here (labels, metadata) or from the page's
// own locale text (card titles and descriptions).

import type { PageSection } from "./pages";

export type HubLocale = "en" | "fr" | "id";

export function hubLocale(locale: string): HubLocale {
  return locale === "fr" || locale === "id" ? locale : "en";
}

type HubText = {
  label: string; // short name: breadcrumb, sidebar, "other categories"
  h1: string;
  intro: string;
  metaTitle: string; // carries the brand; used as an absolute <title>
  metaDescription: string;
};

export const HUBS: Record<HubLocale, Record<PageSection, HubText>> = {
  en: {
    guides: {
      label: "Guides",
      h1: "Guides for owners replacing spreadsheets",
      intro:
        "Plain answers before you spend: what custom software and an ERP cost, whether to build or buy, how to leave Excel or Airtable, and how a project runs step by step.",
      metaTitle: "Custom software and ERP guides for business owners · PRIONATION",
      metaDescription:
        "Plain guides for owners of businesses with 20 to 200 people: what custom software and ERPs cost, build or buy, leaving Excel or Airtable, how a project runs.",
    },
    showcases: {
      label: "Showcases",
      h1: "Systems we built, and what they changed",
      intro:
        "Real projects: a POS used every day by 12 cafés and restaurants, a transport marketplace that left Airtable, a lead platform and local business sites. The problem, what we built and what changed.",
      metaTitle: "Case studies: custom systems built for real businesses · PRIONATION",
      metaDescription:
        "Real builds: a POS used daily by 12 cafés and restaurants, a transport marketplace moved off Airtable and n8n, a lead platform and local business sites.",
    },
    frameworks: {
      label: "Free tools",
      h1: "Free calculators and checklists before you build",
      intro:
        "Work out a selling price, the yearly cost of manual work, or which software fits. Then settle the bigger questions: build or buy, hire or outsource.",
      metaTitle: "Free business calculators: prices, time, software · PRIONATION",
      metaDescription:
        "Six free online tools: selling price, yearly cost of manual work, software comparison, build or buy, hire or outsource, and a readiness check. No email needed.",
    },
    intelligence: {
      label: "Field notes",
      h1: "What AI fixes, and what it can't, by industry",
      intro:
        "Notes from real projects: where AI pays off in logistics and lead generation, what it cannot fix, and what to measure before you automate.",
      metaTitle: "AI in logistics and lead generation: field notes · PRIONATION",
      metaDescription:
        "Notes from real projects: where AI pays off in logistics and lead generation, what it cannot fix, and what to measure before you automate anything.",
    },
    systems: {
      label: "Systems",
      h1: "Systems we build, one job at a time",
      intro: "Customer records, stock, scheduling, client portals. What each one costs, which ready-made tools to try first, and when your own system is worth it.",
      metaTitle: "Custom CRM, inventory, scheduling and client portals · PRIONATION",
      metaDescription: "Custom CRM, inventory, scheduling and client portal systems: published prices, the ready-made tools to try first, and when building your own pays off.",
    },
    templates: {
      label: "Templates",
      h1: "Free Excel templates for running a small business",
      intro: "Invoices, quotes, purchasing, deliveries, customers, sales, projects, team, equipment and finance. Each file has working formulas, needs no email, and tells you when it is no longer enough.",
      metaTitle: "Free Excel templates: stock, CRM, invoices, roster, cash · PRIONATION",
      metaDescription: "35 free Excel templates with working formulas: invoices, stock, production, budget, KPI dashboard, attendance, projects, pricing and more. No email needed.",
    },
  },
  fr: {
    guides: {
      label: "Guides",
      h1: "Guides pour les dirigeants qui veulent quitter leurs tableurs",
      intro:
        "Des réponses claires avant de dépenser : le prix d'un logiciel sur mesure et d'un ERP, construire ou acheter, quitter Excel ou Airtable, et les étapes d'un projet.",
      metaTitle: "Guides logiciel sur mesure et ERP pour les PME · PRIONATION",
      metaDescription:
        "Des guides clairs pour les entreprises de 20 à 200 personnes : prix d'un logiciel sur mesure et d'un ERP, construire ou acheter, quitter Excel ou Airtable.",
    },
    showcases: {
      label: "Réalisations",
      h1: "Les systèmes que nous avons construits, et ce qu'ils ont changé",
      intro:
        "Des projets réels : une caisse utilisée chaque jour par 12 cafés et restaurants, une marketplace de transport sortie d'Airtable, une plateforme de leads et des sites d'entreprises locales.",
      metaTitle: "Réalisations : logiciels sur mesure pour de vraies entreprises · PRIONATION",
      metaDescription:
        "Des projets réels : une caisse utilisée chaque jour par 12 établissements, une marketplace de transport sortie d'Airtable et n8n, des sites d'entreprises locales.",
    },
    frameworks: {
      label: "Outils gratuits",
      h1: "Calculateurs et check-lists gratuits avant de lancer un projet",
      intro:
        "Calculez un prix de vente, le coût annuel du travail manuel, ou le logiciel qui vous convient. Puis tranchez les grandes questions : construire ou acheter, embaucher ou déléguer.",
      metaTitle: "Calculateurs gratuits pour l'entreprise : prix, temps, logiciel · PRIONATION",
      metaDescription:
        "Six outils en ligne gratuits : prix de vente, coût du travail manuel, comparateur de logiciels, construire ou acheter, embaucher ou déléguer. Sans e-mail.",
    },
    intelligence: {
      label: "Retours de terrain",
      h1: "Ce que l'IA règle, et ce qu'elle ne règle pas, par secteur",
      intro:
        "Des retours de projets réels : où l'IA est rentable en logistique et en génération de leads, ce qu'elle ne corrige pas, et quoi mesurer avant d'automatiser.",
      metaTitle: "IA en logistique et génération de leads : retours de terrain · PRIONATION",
      metaDescription:
        "Des retours de projets réels : où l'IA est rentable en logistique et en génération de leads, ce qu'elle ne corrige pas, et quoi mesurer avant d'automatiser.",
    },
    systems: {
      label: "Systèmes",
      h1: "Les systèmes que nous construisons, un métier à la fois",
      intro: "Clients, stock, planning, espace client. Ce que coûte chaque système, les outils standard à essayer d'abord, et quand le vôtre vaut la peine.",
      metaTitle: "CRM, stock, planning et espace client sur mesure · PRIONATION",
      metaDescription: "CRM, gestion de stock, planning et espace client sur mesure : les prix publiés, les outils standard à essayer d'abord, et quand développer le vôtre.",
    },
    templates: {
      label: "Modèles Excel",
      h1: "Modèles Excel gratuits pour gérer une petite entreprise",
      intro: "Factures, devis, achats, livraisons, clients, ventes, projets, équipe, matériel et finances. Chaque fichier a ses formules, se télécharge sans e-mail et vous dit quand il ne suffit plus.",
      metaTitle: "Modèles Excel gratuits : stock, clients, factures, planning · PRIONATION",
      metaDescription: "35 modèles Excel gratuits avec formules : facture, stock, production, budget, tableau de bord, présence, projet, prix de vente et plus. Sans e-mail.",
    },
  },
  id: {
    guides: {
      label: "Panduan",
      h1: "Panduan untuk pemilik bisnis yang ingin lepas dari spreadsheet",
      intro:
        "Jawaban jelas sebelum Anda membayar: biaya software custom dan ERP, bangun atau beli, pindah dari Excel atau Airtable, dan tahapan sebuah proyek.",
      metaTitle: "Panduan software custom dan ERP untuk pemilik bisnis · PRIONATION",
      metaDescription:
        "Panduan jelas untuk bisnis 20 sampai 200 orang: biaya software custom dan ERP, bangun atau beli, pindah dari Excel atau Airtable, dan tahapan proyek.",
    },
    showcases: {
      label: "Portofolio",
      h1: "Sistem yang kami bangun, dan apa yang berubah",
      intro:
        "Proyek nyata: aplikasi kasir yang dipakai setiap hari oleh 12 kafe dan restoran, marketplace transportasi yang lepas dari Airtable, platform lead, dan situs bisnis lokal.",
      metaTitle: "Portofolio: sistem custom untuk bisnis nyata · PRIONATION",
      metaDescription:
        "Proyek nyata: aplikasi kasir yang dipakai setiap hari oleh 12 outlet, marketplace transportasi yang lepas dari Airtable dan n8n, platform lead, dan situs bisnis lokal.",
    },
    frameworks: {
      label: "Alat gratis",
      h1: "Kalkulator dan checklist gratis sebelum membangun",
      intro:
        "Hitung harga jual, biaya kerja manual setahun, atau software yang cocok. Lalu jawab pertanyaan besarnya: bangun atau beli, rekrut atau pakai tim luar.",
      metaTitle: "Kalkulator bisnis gratis: harga, waktu, dan software · PRIONATION",
      metaDescription:
        "Enam alat online gratis: harga jual, biaya kerja manual, perbandingan software, bangun atau beli, rekrut atau tim luar, dan cek kesiapan. Tanpa email.",
    },
    intelligence: {
      label: "Catatan lapangan",
      h1: "Apa yang bisa diatasi AI, dan yang tidak, per industri",
      intro:
        "Catatan dari proyek nyata: di mana AI menguntungkan di logistik dan generasi lead, apa yang tak bisa diperbaikinya, dan apa yang diukur sebelum otomasi.",
      metaTitle: "AI untuk logistik dan generasi lead: catatan lapangan · PRIONATION",
      metaDescription:
        "Catatan dari proyek nyata: di mana AI menguntungkan di logistik dan generasi lead, apa yang tak bisa diperbaikinya, dan apa yang diukur sebelum otomasi.",
    },
    systems: {
      label: "Sistem",
      h1: "Sistem yang kami bangun, satu pekerjaan demi satu",
      intro: "Data pelanggan, stok, jadwal, portal pelanggan. Berapa biaya masing-masing, tool siap pakai yang perlu dicoba dulu, dan kapan sistem sendiri sepadan.",
      metaTitle: "CRM, stok, jadwal, dan portal pelanggan custom · PRIONATION",
      metaDescription: "CRM, stok, jadwal, dan portal pelanggan custom: harga yang dipublikasikan, tool siap pakai yang perlu dicoba dulu, dan kapan membuat sendiri sepadan.",
    },
    templates: {
      label: "Template Excel",
      h1: "Template Excel gratis untuk mengelola usaha kecil",
      intro: "Invoice, penawaran, pembelian, pengiriman, pelanggan, penjualan, proyek, karyawan, aset, dan keuangan. Setiap file punya rumus yang jalan, tanpa email, dan memberi tahu kapan file itu tidak cukup lagi.",
      metaTitle: "Template Excel gratis: stok, pelanggan, piutang, kas · PRIONATION",
      metaDescription: "35 template Excel gratis dengan rumus: invoice, stok barang, produksi, anggaran, dashboard KPI, absensi, proyek, harga jual, dan lainnya.",
    },
  },
};

// Small labels used on the hubs and inside articles.
export const UI: Record<
  HubLocale,
  {
    home: string;
    featured: string;
    readArticle: string;
    read: string;
    more: string; // "More" before a hub label in the article sidebar
    otherCategories: string;
    categories: string;
    noArticles: string;
    onThisPage: string;
    summary: string;
    updated: string;
    by: string;
    founder: string;
    aboutAuthor: string;
    sources: string;
    authorBio: string;
    bridgeLabel: string;
    bridgeLead: string;
    bridgeRead: string;
    bridgeSprint: string;
    otherGuides: string;
    sidebarCta: string;
    share: string;
    shareOn: string;
    copyLink: string;
  }
> = {
  en: {
    home: "Home",
    featured: "Featured",
    readArticle: "Read article",
    read: "Read",
    more: "More",
    otherCategories: "Explore other categories",
    categories: "Categories",
    noArticles: "No articles published yet. Check back soon.",
    onThisPage: "On this page",
    summary: "In short",
    updated: "Updated",
    by: "By",
    founder: "founder",
    aboutAuthor: "About the author",
    sources: "Sources",
    authorBio: "Darwin Prayoga founded PRIONATION and leads every project himself. The team has shipped more than 20 systems in 2026, including Epidom, the POS that 12 cafés, bakeries and restaurants use every day.",
    bridgeLabel: "For business owners",
    bridgeLead: "Run a business of 20 to 200 people? This page is written for technical teams.",
    bridgeRead: "The owner's version:",
    bridgeSprint: "Or start with the €300 Blueprint Sprint",
    otherGuides: "More guides",
    sidebarCta: "A blueprint and a working demo in 2 weeks.",
    share: "Share",
    shareOn: "Share on",
    copyLink: "Copy link",
  },
  fr: {
    home: "Accueil",
    featured: "À la une",
    readArticle: "Lire l'article",
    read: "Lire",
    more: "Autres",
    otherCategories: "Explorer les autres rubriques",
    categories: "Rubriques",
    noArticles: "Aucun article publié pour l'instant. Revenez bientôt.",
    onThisPage: "Sur cette page",
    summary: "En bref",
    updated: "Mis à jour le",
    by: "Par",
    founder: "fondateur",
    aboutAuthor: "L'auteur",
    sources: "Sources",
    authorBio: "Darwin Prayoga a fondé PRIONATION et dirige lui-même chaque projet. L'équipe a livré plus de 20 systèmes en 2026, dont Epidom, la caisse que 12 cafés, boulangeries et restaurants utilisent chaque jour.",
    bridgeLabel: "Pour les dirigeants",
    bridgeLead: "Vous dirigez une entreprise de 20 à 200 personnes ? Cette page s'adresse aux équipes techniques.",
    bridgeRead: "La version pour les dirigeants :",
    bridgeSprint: "Ou commencez par le Blueprint Sprint à 300 €",
    otherGuides: "Autres guides",
    sidebarCta: "Un plan et une démo fonctionnelle en 2 semaines.",
    share: "Partager",
    shareOn: "Partager sur",
    copyLink: "Copier le lien",
  },
  id: {
    home: "Beranda",
    featured: "Pilihan",
    readArticle: "Baca artikel",
    read: "Baca",
    more: "Lainnya:",
    otherCategories: "Jelajahi kategori lain",
    categories: "Kategori",
    noArticles: "Belum ada artikel. Kembali lagi nanti.",
    onThisPage: "Di halaman ini",
    summary: "Ringkasnya",
    updated: "Diperbarui",
    by: "Oleh",
    founder: "pendiri",
    aboutAuthor: "Tentang penulis",
    sources: "Sumber",
    authorBio: "Darwin Prayoga mendirikan PRIONATION dan memimpin sendiri setiap proyek. Timnya telah merilis lebih dari 20 sistem pada 2026, termasuk Epidom, aplikasi kasir yang dipakai setiap hari oleh 12 kafe, toko roti, dan restoran.",
    bridgeLabel: "Untuk pemilik bisnis",
    bridgeLead: "Menjalankan bisnis dengan 20 sampai 200 karyawan? Halaman ini ditulis untuk tim teknis.",
    bridgeRead: "Versi untuk pemilik bisnis:",
    bridgeSprint: "Atau mulai dengan Blueprint Sprint €300",
    otherGuides: "Panduan lainnya",
    sidebarCta: "Blueprint dan demo yang berfungsi dalam 2 minggu.",
    share: "Bagikan",
    shareOn: "Bagikan ke",
    copyLink: "Salin tautan",
  },
};

export type HubCluster = {
  id: string;
  title: Record<HubLocale, string>;
  blurb: Record<HubLocale, string>;
  slugs: string[];
};

// Guides grouped by the question a buyer is asking, in the order they usually
// ask it. Each group renders as its own <h2> on the /guides hub. A published
// guide missing from every group still shows, under "More guides"
// (tests/content/hubs.test.ts keeps the list complete).
export const GUIDE_CLUSTERS: HubCluster[] = [
  {
    id: "spreadsheets",
    title: {
      en: "Leaving Excel or Airtable",
      fr: "Quitter Excel ou Airtable",
      id: "Lepas dari Excel atau Airtable",
    },
    blurb: {
      en: "The signs a spreadsheet has become a system, and the ways out.",
      fr: "Les signes qu'un tableur est devenu un système, et comment en sortir.",
      id: "Tanda spreadsheet sudah menjadi sistem, dan cara keluarnya.",
    },
    slugs: [
      "turn-excel-spreadsheet-into-web-app",
      "replace-excel-with-web-app",
      "move-off-airtable-to-your-own-system",
    ],
  },
  {
    id: "choose",
    title: {
      en: "Build, buy or both?",
      fr: "Construire, acheter ou combiner ?",
      id: "Bangun, beli, atau gabungkan?",
    },
    blurb: {
      en: "Custom software, an ERP, no-code or a ready-made app: what fits a business of 20 to 200 people.",
      fr: "Logiciel sur mesure, ERP, no-code ou logiciel standard : ce qui convient entre 20 et 200 personnes.",
      id: "Software custom, ERP, no-code, atau aplikasi siap pakai: mana yang cocok untuk bisnis 20 sampai 200 orang.",
    },
    slugs: [
      "custom-system-vs-no-code-vs-off-the-shelf",
      "build-business-software-with-ai",
      "custom-software-for-small-business",
      "erp-or-custom-software-for-small-business",
      "custom-erp-for-small-business",
      "custom-business-management-software",
    ],
  },
  {
    id: "costs",
    title: {
      en: "What it costs",
      fr: "Combien ça coûte",
      id: "Berapa biayanya",
    },
    blurb: {
      en: "The bills to expect, before and after launch, and how to pay without carrying the risk.",
      fr: "Les factures à prévoir, avant et après le lancement, et comment payer sans porter le risque.",
      id: "Tagihan yang perlu disiapkan, sebelum dan sesudah rilis, dan cara membayar tanpa menanggung risiko.",
    },
    slugs: [
      "custom-operations-system-cost",
      "erp-cost-for-small-business",
      "fixed-price-vs-hourly-custom-software",
    ],
  },
  {
    id: "project",
    title: {
      en: "Running the project",
      fr: "Mener le projet",
      id: "Menjalankan proyek",
    },
    blurb: {
      en: "From a one-page brief to a first version your team uses.",
      fr: "D'un cahier des charges d'une page à une première version utilisée par votre équipe.",
      id: "Dari brief satu halaman sampai versi pertama yang dipakai tim Anda.",
    },
    slugs: [
      "choose-custom-software-development-company",
      "custom-software-development-steps",
      "scope-system-to-replace-spreadsheets",
      "mvp-first-version-of-your-system",
    ],
  },
  {
    id: "industries",
    title: {
      en: "By industry",
      fr: "Par secteur",
      id: "Per industri",
    },
    blurb: {
      en: "What cafés, restaurants and delivery businesses need from their software.",
      fr: "Ce que les cafés, restaurants et entreprises de livraison attendent de leur logiciel.",
      id: "Yang dibutuhkan kafe, restoran, dan bisnis pengiriman dari software-nya.",
    },
    slugs: ["cafe-bakery-restaurant-software", "bakery-management-software", "custom-delivery-transport-software"],
  },
  {
    id: "2027",
    title: {
      en: "Preparing for 2027",
      fr: "Préparer 2027",
      id: "Bersiap untuk 2027",
    },
    blurb: {
      en: "The dates already fixed, what we expect, and what to do first.",
      fr: "Les dates déjà fixées, ce que nous prévoyons, et par quoi commencer.",
      id: "Tanggal yang sudah pasti, perkiraan kami, dan apa yang dikerjakan lebih dulu.",
    },
    slugs: ["business-software-trends-2027", "e-invoicing-2027"],
  },
];

// The free templates grouped by job, in the same way (tests/content/hubs.test.ts
// keeps the list complete). Thirty-five cards in one grid were hard to scan.
export const TEMPLATE_CLUSTERS: HubCluster[] = [
  {
    id: "sales",
    title: { en: "Selling and getting paid", fr: "Vendre et être payé", id: "Menjual dan menagih" },
    blurb: { en: "From the price to the quote, the order and the payment.", fr: "Du prix au devis, à la commande et au paiement.", id: "Dari harga, penawaran, pesanan, sampai pembayaran." },
    slugs: [
      "quote-template",
      "invoice-template",
      "invoice-tracker-template",
      "price-calculator-template",
      "customer-list-template",
      "sales-tracker-template",
      "order-tracker-template",
    ],
  },
  {
    id: "stock",
    title: { en: "Stock, purchasing and production", fr: "Stock, achats et production", id: "Stok, pembelian, dan produksi" },
    blurb: { en: "What you have, what to buy and what to make this week.", fr: "Ce que vous avez, ce qu'il faut acheter et ce qu'il faut fabriquer.", id: "Apa yang ada, apa yang dibeli, dan apa yang dibuat minggu ini." },
    slugs: [
      "stock-inventory-template",
      "purchase-order-template",
      "bill-of-materials-template",
      "production-schedule-template",
      "vendor-comparison-template",
    ],
  },
  {
    id: "jobs",
    title: { en: "Deliveries, jobs and equipment", fr: "Livraisons, interventions et matériel", id: "Pengiriman, pekerjaan, dan peralatan" },
    blurb: { en: "Papers to sign on site, and lists that remember them.", fr: "Les documents à signer sur place, et les listes qui en gardent la trace.", id: "Dokumen untuk ditandatangani di lokasi, dan daftar yang mencatatnya." },
    slugs: [
      "work-order-template",
      "delivery-note-template",
      "packing-list-template",
      "booking-schedule-template",
      "maintenance-log-template",
      "asset-register-template",
    ],
  },
  {
    id: "projects",
    title: { en: "Projects and plans", fr: "Projets et plans d'action", id: "Proyek dan rencana" },
    blurb: { en: "Who does what, by when, and what it costs.", fr: "Qui fait quoi, pour quand, et combien cela coûte.", id: "Siapa mengerjakan apa, kapan selesai, dan berapa biayanya." },
    slugs: [
      "project-tracker-template",
      "gantt-chart-template",
      "action-plan-template",
      "job-cost-tracker-template",
    ],
  },
  {
    id: "team",
    title: { en: "Team and hours", fr: "Équipe et heures", id: "Tim dan jam kerja" },
    blurb: { en: "Rosters, attendance, leave and who can do what.", fr: "Plannings, présences, congés et compétences.", id: "Jadwal, absensi, cuti, dan siapa bisa apa." },
    slugs: [
      "staff-roster-template",
      "attendance-sheet-template",
      "timesheet-template",
      "leave-tracker-template",
      "skills-matrix-template",
    ],
  },
  {
    id: "money",
    title: { en: "Money and steering", fr: "Finances et pilotage", id: "Keuangan dan kendali usaha" },
    blurb: { en: "Cash, budget and the few numbers worth watching.", fr: "Trésorerie, budget et les quelques chiffres à suivre.", id: "Kas, anggaran, dan beberapa angka yang perlu dipantau." },
    slugs: [
      "kpi-dashboard-template",
      "business-budget-template",
      "cash-flow-forecast-template",
      "cash-book-template",
      "bank-reconciliation-template",
      "expense-report-template",
      "break-even-template",
      "loan-amortization-template",
    ],
  },
];

const MONTHS: Record<HubLocale, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
};

// "2026-12-14" → "14 December 2026" / "14 décembre 2026" / "14 Desember 2026".
// Done by hand rather than with Intl so the server and the browser always print
// the same string (no hydration mismatch from differing ICU data).
export function formatDay(iso: string, locale: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const [, y, mo, d] = m;
  return `${Number(d)} ${MONTHS[hubLocale(locale)][Number(mo) - 1]} ${y}`;
}
