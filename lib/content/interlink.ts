// Render-time contextual internal links for cluster-article bodies. Each entry
// maps a canonical phrase (per locale) to a destination page; ContentArticle
// wraps the FIRST occurrence of each phrase (document order, once per article)
// in a localized <Link>, skipping self-links.
//
// Why render-time instead of marking up the copy: the bodies are plain string[]
// (no markdown/JSX), and this keeps them that way. The failure mode is safe — a
// phrase that does not appear simply yields no link, so imperfect phrasing can
// never break a page. Phrases were chosen from high-frequency, unambiguous terms
// that actually occur in each locale's content.

export type Interlink = { href: string; phrases: Record<string, string[]> };

export const INTERLINKS: Interlink[] = [
  {
    href: "/ai-product-engineering-for-mid-market-companies/glossary",
    phrases: {
      en: ["golden dataset", "golden set"],
      fr: ["jeu de données de référence"],
      id: ["dataset acuan", "golden dataset", "golden set"],
    },
  },
  {
    href: "/guides/custom-erp-for-small-business",
    phrases: { en: ["custom ERP"], fr: ["ERP sur mesure"], id: ["ERP custom"] },
  },
  {
    href: "/guides/replace-excel-with-web-app",
    phrases: {
      en: ["spreadsheet-to-app converter", "spreadsheet to app converter"],
      fr: ["convertisseur de tableur"],
      id: ["konverter spreadsheet"],
    },
  },
  {
    href: "/guides/custom-operations-system-cost",
    phrases: {
      en: ["what custom software costs"],
      fr: ["prix d'un logiciel sur mesure"],
      id: ["biaya pembuatan software custom"],
    },
  },
  {
    href: "/guides/custom-system-vs-no-code-vs-off-the-shelf",
    phrases: {
      en: ["custom, no-code and off-the-shelf"],
      fr: ["sur mesure, no-code ou standard"],
      id: ["custom, no-code, atau siap pakai"],
    },
  },
  {
    href: "/guides/fixed-price-vs-hourly-custom-software",
    phrases: {
      en: ["fixed price or hourly"],
      fr: ["forfait ou en régie"],
      id: ["harga tetap atau per jam"],
    },
  },
  {
    href: "/guides/erp-cost-for-small-business",
    phrases: { en: ["cost of an ERP"], fr: ["coût d'un ERP"], id: ["biaya ERP"] },
  },
  // v3.30.9: anchors for the guides closest to page 1 in Search Console
  // (positions 13–27 on 2026-12-24). Each phrase is written into 3–4 related
  // guides so the target gets in-text links, not only sidebar links.
  {
    href: "/guides/custom-delivery-transport-software",
    phrases: {
      en: ["software for a delivery or transport business"],
      fr: ["logiciel de livraison"],
      id: ["software pengiriman"],
    },
  },
  {
    href: "/guides/custom-business-management-software",
    phrases: {
      en: ["custom business management software"],
      fr: ["logiciel de gestion sur mesure"],
      id: ["aplikasi manajemen bisnis custom"],
    },
  },
  {
    href: "/guides/cafe-bakery-restaurant-software",
    phrases: {
      en: ["software for a café or restaurant"],
      fr: ["logiciel pour un café ou un restaurant"],
      id: ["aplikasi kasir dan stok untuk kafe"],
    },
  },
  {
    href: "/guides/custom-software-development-steps",
    phrases: {
      en: ["steps of a custom software project"],
      fr: ["étapes de la création d'un logiciel sur mesure"],
      id: ["tahapan pembuatan software custom"],
    },
  },
  {
    href: "/guides/build-business-software-with-ai",
    phrases: {
      en: ["build it with AI", "AI app builder"],
      fr: ["créer un logiciel avec l'IA"],
      id: ["membuat aplikasi dengan AI"],
    },
  },
  {
    href: "/guides/choose-custom-software-development-company",
    phrases: {
      en: ["choose a custom software development company"],
      fr: ["choisir une agence de développement logiciel"],
      id: ["memilih software house"],
    },
  },
  {
    href: "/guides/bakery-management-software",
    phrases: {
      en: ["bakery management software"],
      fr: ["logiciel de gestion pour boulangerie"],
      id: ["aplikasi manajemen toko roti"],
    },
  },
  {
    href: "/guides/custom-software-for-small-business",
    phrases: {
      en: ["custom software for a small business"],
      fr: ["logiciel sur mesure pour une PME"],
      id: ["jasa pembuatan software custom"],
    },
  },
  // v3.32.0: systems pages, the 2027 guides and the brief builder.
  {
    href: "/systems/custom-crm",
    phrases: {
      en: ["what a custom CRM costs"],
      fr: ["prix d'un CRM sur mesure"],
      id: ["biaya CRM custom"],
    },
  },
  {
    href: "/systems/custom-inventory-system",
    phrases: {
      en: ["custom inventory system"],
      fr: ["système de stock sur mesure"],
      id: ["sistem stok custom"],
    },
  },
  {
    href: "/systems/custom-scheduling-system",
    phrases: {
      en: ["custom scheduling software"],
      fr: ["logiciel de planning sur mesure"],
      id: ["sistem jadwal custom"],
    },
  },
  {
    href: "/systems/custom-client-portal",
    phrases: {
      en: ["custom client portal"],
      fr: ["espace client sur mesure"],
      id: ["portal pelanggan custom"],
    },
  },
  {
    href: "/guides/e-invoicing-2027",
    phrases: {
      en: ["e-invoicing deadlines for 2027"],
      fr: ["facturation électronique en 2027"],
      id: ["faktur elektronik 2027"],
    },
  },
  {
    href: "/guides/business-software-trends-2027",
    phrases: {
      en: ["software predictions for 2027"],
      fr: ["tendances logicielles 2027"],
      id: ["prediksi software 2027"],
    },
  },
  {
    href: "/guides/scope-system-to-replace-spreadsheets",
    phrases: {
      en: ["software brief builder"],
      fr: ["générateur gratuit de cahier des charges"],
      id: ["pembuat brief software"],
    },
  },
  // v3.33.0: the Excel template library.
  {
    href: "/templates/stock-inventory-template",
    phrases: {
      en: ["free Excel stock template", "Excel inventory template"],
      fr: ["modèle Excel de gestion de stock", "tableau de gestion de stock"],
      id: ["template Excel stok gratis", "template stok barang kami"],
    },
  },
  {
    href: "/templates/customer-list-template",
    phrases: {
      en: ["free Excel CRM template"],
      fr: ["fichier client Excel"],
      id: ["template data pelanggan"],
    },
  },
  {
    href: "/templates/invoice-tracker-template",
    phrases: {
      en: ["free Excel invoice tracker"],
      fr: ["tableau de suivi des factures"],
      id: ["template catatan piutang"],
    },
  },
  {
    href: "/templates/order-tracker-template",
    phrases: {
      en: ["free Excel order tracker"],
      fr: ["tableau de suivi des commandes"],
      id: ["template orderan Excel"],
    },
  },
  {
    href: "/templates/staff-roster-template",
    phrases: {
      en: ["free staff roster template"],
      fr: ["planning équipe Excel"],
      id: ["template jadwal shift"],
    },
  },
  {
    href: "/templates/cash-book-template",
    phrases: {
      en: ["free Excel cash book"],
      fr: ["livre de caisse Excel"],
      id: ["buku kas Excel"],
    },
  },
  {
    href: "/templates/purchase-order-template",
    phrases: {
      en: ["free purchase order template"],
      fr: ["modèle de bon de commande Excel"],
      id: ["template purchase order Excel"],
    },
  },
  {
    href: "/templates/quote-template",
    phrases: {
      en: ["free quote template"],
      fr: ["modèle de devis Excel"],
      id: ["template penawaran harga Excel"],
    },
  },
  {
    href: "/templates/timesheet-template",
    phrases: {
      en: ["free timesheet template"],
      fr: ["suivi des heures Excel"],
      id: ["template timesheet Excel"],
    },
  },
  {
    href: "/templates/job-cost-tracker-template",
    phrases: {
      en: ["free job costing template"],
      fr: ["suivi de chantier Excel"],
      id: ["template laporan proyek Excel"],
    },
  },
  {
    href: "/templates/maintenance-log-template",
    phrases: {
      en: ["free maintenance log"],
      fr: ["suivi de maintenance Excel"],
      id: ["template jadwal maintenance Excel"],
    },
  },
  {
    href: "/templates/cash-flow-forecast-template",
    phrases: {
      en: ["free cash flow forecast template"],
      fr: ["plan de trésorerie Excel"],
      id: ["template cash flow Excel"],
    },
  },
  {
    href: "/templates/invoice-template",
    phrases: {
      en: ["free invoice template"],
      fr: ["modèle de facture Excel"],
      id: ["contoh invoice Excel"],
    },
  },
  {
    href: "/templates/delivery-note-template",
    phrases: {
      en: ["free delivery note template"],
      fr: ["modèle de bon de livraison Excel"],
      id: ["template surat jalan Excel"],
    },
  },
  {
    href: "/templates/expense-report-template",
    phrases: {
      en: ["free expense report template"],
      fr: ["modèle de note de frais Excel"],
      id: ["template laporan pengeluaran Excel"],
    },
  },
  {
    href: "/templates/leave-tracker-template",
    phrases: {
      en: ["free leave tracker"],
      fr: ["planning des congés Excel"],
      id: ["template cuti karyawan Excel"],
    },
  },
  {
    href: "/templates/gantt-chart-template",
    phrases: {
      en: ["free Gantt chart template"],
      fr: ["diagramme de Gantt Excel"],
      id: ["template Gantt chart Excel"],
    },
  },
  {
    href: "/templates/asset-register-template",
    phrases: {
      en: ["free asset register"],
      fr: ["inventaire de matériel Excel"],
      id: ["template inventaris barang Excel"],
    },
  },
  {
    href: "/templates/sales-tracker-template",
    phrases: {
      en: ["free sales tracker"],
      fr: ["tableau de bord commercial Excel"],
      id: ["template laporan penjualan sales Excel"],
    },
  },
  {
    href: "/templates/loan-amortization-template",
    phrases: {
      en: ["free loan amortization schedule"],
      fr: ["tableau d'amortissement Excel"],
      id: ["template cicilan pinjaman Excel"],
    },
  },
  {
    href: "/templates/break-even-template",
    phrases: {
      en: ["free break-even template"],
      fr: ["seuil de rentabilité sur Excel"],
      id: ["template BEP Excel"],
    },
  },
  {
    href: "/templates/project-tracker-template",
    phrases: {
      en: ["free project tracker"],
      fr: ["suivi de projet sur Excel"],
      id: ["template tracking project Excel"],
    },
  },
  {
    href: "/templates/production-schedule-template",
    phrases: {
      en: ["free production schedule"],
      fr: ["planning de production Excel"],
      id: ["template jadwal produksi Excel"],
    },
  },
  {
    href: "/templates/vendor-comparison-template",
    phrases: {
      en: ["free vendor comparison template"],
      fr: ["tableau comparatif de fournisseurs"],
      id: ["template perbandingan vendor"],
    },
  },
  {
    href: "/templates/kpi-dashboard-template",
    phrases: {
      en: ["free KPI dashboard"],
      fr: ["tableau de bord KPI Excel"],
      id: ["template dashboard KPI Excel"],
    },
  },
  {
    href: "/templates/work-order-template",
    phrases: {
      en: ["free work order template"],
      fr: ["bon de travail Excel"],
      id: ["template work order Excel"],
    },
  },
  {
    href: "/templates/action-plan-template",
    phrases: {
      en: ["free action plan template"],
      fr: ["modèle de plan d'action Excel"],
      id: ["template action plan Excel"],
    },
  },
  {
    href: "/templates/price-calculator-template",
    phrases: {
      en: ["free price calculator"],
      fr: ["calcul du prix de vente sur Excel"],
      id: ["template hitung harga jual Excel"],
    },
  },
  {
    href: "/templates/business-budget-template",
    phrases: {
      en: ["free business budget template"],
      fr: ["modèle de budget d'entreprise Excel"],
      id: ["template anggaran perusahaan"],
    },
  },
  {
    href: "/templates/attendance-sheet-template",
    phrases: {
      en: ["free attendance sheet"],
      fr: ["feuille de présence Excel"],
      id: ["template absensi karyawan Excel"],
    },
  },
  {
    href: "/templates/packing-list-template",
    phrases: {
      en: ["free packing list template"],
      fr: ["liste de colisage Excel"],
      id: ["template packing list Excel"],
    },
  },
  {
    href: "/templates/bill-of-materials-template",
    phrases: {
      en: ["free bill of materials template"],
      fr: ["nomenclature produit sur Excel"],
      id: ["template bill of materials Excel"],
    },
  },
  {
    href: "/templates/bank-reconciliation-template",
    phrases: {
      en: ["free bank reconciliation template"],
      fr: ["modèle de rapprochement bancaire Excel"],
      id: ["template rekonsiliasi bank Excel"],
    },
  },
  {
    href: "/templates/skills-matrix-template",
    phrases: {
      en: ["free skills matrix"],
      fr: ["matrice de compétences sur Excel"],
      id: ["template matriks kompetensi Excel"],
    },
  },
  {
    href: "/templates/booking-schedule-template",
    phrases: {
      en: ["free booking schedule"],
      fr: ["planning de réservation Excel"],
      id: ["template jadwal booking Excel"],
    },
  },
  {
    href: "/frameworks/safety-stock-calculator",
    phrases: {
      en: ["safety stock calculator"],
      fr: ["calcul du stock de sécurité"],
      id: ["kalkulator safety stock"],
    },
  },
  {
    href: "/frameworks/sku-generator",
    phrases: {
      en: ["SKU generator"],
      fr: ["générateur de SKU"],
      id: ["generator SKU"],
    },
  },
  {
    href: "/frameworks/invoice-generator",
    phrases: {
      en: ["online invoice generator"],
      fr: ["générateur de facture"],
      id: ["buat invoice online"],
    },
  },
  {
    href: "/frameworks/selling-price-calculator",
    phrases: {
      en: ["online selling price calculator"],
      fr: ["calculateur de prix de vente"],
      id: ["kalkulator harga jual"],
    },
  },
  {
    href: "/frameworks/manual-work-cost-calculator",
    phrases: {
      en: ["manual work cost calculator"],
      fr: ["calculateur du coût du travail manuel"],
      id: ["kalkulator biaya kerja manual"],
    },
  },
  {
    href: "/frameworks/software-comparison-tool",
    phrases: {
      en: ["software comparison tool"],
      fr: ["comparateur de logiciels"],
      id: ["alat perbandingan software"],
    },
  },
];
