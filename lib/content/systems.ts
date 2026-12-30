// What a /systems page shows beside its text (lib/content/text/systems-*.ts):
// one real screen of a system we built, the case study behind it, and the
// schema.org service type. The three Epidom screens come from its public
// read-only demo café (sample data), captured 2026-12-30; the Expeditop one from
// the client's demo account (fictional names). See private-assets/<slug>/NOTES.md.
import type { HubLocale } from "./hubs";

export type SystemPage = {
  image: string;
  alt: Record<HubLocale, string>;
  caption: Record<HubLocale, string>;
  showcase: string;
  serviceType: string;
};

const EPIDOM_CAPTION: Record<HubLocale, string> = {
  en: "Epidom, our own product, with sample data.",
  fr: "Epidom, notre propre produit, avec des données d'exemple.",
  id: "Epidom, produk kami sendiri, dengan data contoh.",
};

export const SYSTEM_PAGES: Record<string, SystemPage> = {
  "custom-crm": {
    image: "/work/epidom-customers-2026-12.png",
    alt: {
      en: "Customer list in Epidom, with orders, total spent and last visit for each customer",
      fr: "Liste des clients dans Epidom, avec les commandes, le total dépensé et la dernière visite de chacun",
      id: "Daftar pelanggan di Epidom, dengan pesanan, total belanja, dan kunjungan terakhir setiap pelanggan",
    },
    caption: EPIDOM_CAPTION,
    showcase: "/showcases/epidom",
    serviceType: "Custom CRM development",
  },
  "custom-inventory-system": {
    image: "/work/epidom-stock-2026-12.png",
    alt: {
      en: "Stock screen in Epidom, with quantities and stock status for each item",
      fr: "Écran de stock dans Epidom, avec les quantités et l'état du stock de chaque article",
      id: "Layar stok di Epidom, dengan jumlah dan status stok setiap barang",
    },
    caption: EPIDOM_CAPTION,
    showcase: "/showcases/epidom",
    serviceType: "Custom inventory management software development",
  },
  "custom-scheduling-system": {
    image: "/work/epidom-schedule-2026-12.png",
    alt: {
      en: "Weekly staff rota in Epidom, with shift blocks for each person",
      fr: "Planning hebdomadaire de l'équipe dans Epidom, avec les horaires de chaque personne",
      id: "Jadwal staf mingguan di Epidom, dengan blok shift setiap orang",
    },
    caption: EPIDOM_CAPTION,
    showcase: "/showcases/epidom",
    serviceType: "Custom scheduling software development",
  },
  "custom-client-portal": {
    image: "/work/expeditop-app-offers-2026-11.png",
    alt: {
      en: "Customer view in Expeditop comparing the offers received from carriers",
      fr: "Espace client Expeditop, où le client compare les offres reçues des transporteurs",
      id: "Tampilan pelanggan di Expeditop untuk membandingkan penawaran dari pengangkut",
    },
    caption: {
      en: "Expeditop, a marketplace we built, on a demonstration account.",
      fr: "Expeditop, une marketplace que nous avons construite, sur un compte de démonstration.",
      id: "Expeditop, marketplace yang kami bangun, di akun demo.",
    },
    showcase: "/showcases/expeditop",
    serviceType: "Custom client portal development",
  },
};
