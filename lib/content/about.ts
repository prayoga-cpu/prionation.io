import { CONTACT_EMAIL, FOUNDING_DATE, LEGAL_NAME } from "@/lib/seo/site";
import type { HubLocale } from "./hubs";

// /about: who PRIONATION is, in plain facts that people and AI assistants can
// check and quote. Only facts already confirmed elsewhere on the site
// (lib/seo/site.ts, the homepage team section and the case studies).

type Link = { text: string; href: string; label: string };
export type AboutText = {
  title: string; description: string; h1: string; lead: string;
  factsTitle: string; facts: [string, string][];
  buildTitle: string; build: Link[];
  notTitle: string; not: string[];
  proofTitle: string; proof: Link[];
  peopleTitle: string; people: { name: string; role: string; text: string }[];
  howTitle: string; how: string[]; sprint: string;
  checkTitle: string; check: string;
  home: string; crumb: string;
};

export const ABOUT: Record<HubLocale, AboutText> = {
  en: {
    title: "About PRIONATION: custom software for small businesses",
    description: "PRIONATION builds custom operations software for owner-led businesses of 20 to 200 people in France, Australia and Southeast Asia. Who we are and how we work.",
    h1: "What is PRIONATION?",
    lead: "PRIONATION is a software company that replaces spreadsheets and disconnected tools with one system built for the business that uses it. Its clients are owner-led businesses of 20 to 200 people in France, Australia and Southeast Asia. Every project starts with a two-week Blueprint Sprint for €300, which ends with a working demo.",
    factsTitle: "The facts",
    facts: [
      ["What we make", "Custom CRM, stock, scheduling and production systems, client portals, dashboards and apps"],
      ["Who it is for", "Owner-led businesses of 20 to 200 people that run on spreadsheets and too many tools"],
      ["Where", "Built in Bali, with a contact in Paris. Clients in France, Australia and Southeast Asia"],
      ["Languages", "English, French and Indonesian"],
      ["First step", "Blueprint Sprint: two weeks, €300, counted toward the build"],
      ["After the demo", "A fixed price for the first version. You can stop after the sprint"],
      ["Who owns the code", "You do: the code, the accounts and all logins"],
      ["Company", `${LEGAL_NAME}, founded in ${FOUNDING_DATE}`],
      ["Contact", CONTACT_EMAIL],
    ],
    buildTitle: "What we build",
    build: [
      { label: "Custom CRM", href: "/systems/custom-crm", text: "Customers, quotes and follow-ups in one place, with your own steps." },
      { label: "Stock and purchasing", href: "/systems/custom-inventory-system", text: "What you have, what is reserved and what to order, across sites." },
      { label: "Scheduling", href: "/systems/custom-scheduling-system", text: "Staff, jobs, rooms and vehicles, with the rules that are yours." },
      { label: "Client portals", href: "/systems/custom-client-portal", text: "Each customer sees their orders, files and invoices without calling you." },
    ],
    notTitle: "When we are not the right choice",
    not: ["A ready-made app already fits the way you work. Buy it; we will say so on the first call.", "One person uses the file and it does the job. Keep it: our templates are free.", "You need accounting or payroll software. Those rules change every year, so buy a product and connect it."],
    proofTitle: "Systems that run today",
    proof: [
      { label: "Epidom", href: "/showcases/epidom", text: "Our own product: a till, stock and staff system that 12 cafés, bakeries and restaurants use every day." },
      { label: "Expeditop", href: "/showcases/expeditop", text: "A French transport marketplace, moved off Airtable and n8n to its own platform." },
      { label: "All case studies", href: "/showcases", text: "The Lead Agent in Australia, local businesses in France, and our own free app, Clipbored." },
    ],
    peopleTitle: "Who you deal with",
    people: [
      { name: "Darwin Prayoga", role: "Founder", text: "Leads every project. Built Epidom, and the booking and till system of Fadedlines Barbershop in Melbourne." },
      { name: "Evan Cao", role: "Chief Revenue Officer, Paris", text: "Founder of Epidom. Your contact in Paris, in English or French." },
      { name: "The team", role: "Bali", text: "Senior engineers, managed remotely, working in your time zone." },
    ],
    howTitle: "How a project goes",
    how: ["A 30-minute call. You show the file or the process that slows you down.", "The Blueprint Sprint. Week one: a blueprint and a roadmap. Week two: a demo you can click.", "A fixed price for the first version, if you want to continue. It is usually live about six weeks after the start.", "Support and new features for as long as you need them."],
    sprint: "See the Blueprint Sprint in detail",
    checkTitle: "How our guides are made",
    check: "Our guides and free files are written by the people who build the systems. Prices come from the companies' own pages, with a link to each one. We do not publish invented reviews, figures or clients, and no vendor pays to appear. Formulas in the free files are recalculated by an automatic check before they go online.",
    home: "Home", crumb: "About",
  },
  fr: {
    title: "À propos de PRIONATION : logiciels sur mesure pour PME",
    description: "PRIONATION crée des logiciels de gestion sur mesure pour les entreprises de 20 à 200 personnes en France, en Australie et en Asie du Sud-Est. Qui nous sommes.",
    h1: "Qu'est-ce que PRIONATION ?",
    lead: "PRIONATION est une entreprise de logiciels qui remplace les tableurs et les outils dispersés par un seul système, construit pour l'entreprise qui l'utilise. Ses clients sont des entreprises de 20 à 200 personnes, dirigées par leur propriétaire, en France, en Australie et en Asie du Sud-Est. Chaque projet commence par un Blueprint Sprint de deux semaines à 300 €, qui se termine par une démo fonctionnelle.",
    factsTitle: "Les faits",
    facts: [
      ["Ce que nous créons", "CRM, stock, planning et production sur mesure, espaces clients, tableaux de bord et applications"],
      ["Pour qui", "Des entreprises de 20 à 200 personnes qui tournent avec des tableurs et trop d'outils"],
      ["Où", "Construit à Bali, avec un interlocuteur à Paris. Clients en France, en Australie et en Asie du Sud-Est"],
      ["Langues", "Français, anglais et indonésien"],
      ["Première étape", "Blueprint Sprint : deux semaines, 300 €, déduits du projet"],
      ["Après la démo", "Un prix fixe pour la première version. Vous pouvez vous arrêter après le sprint"],
      ["À qui appartient le code", "À vous : le code, les comptes et tous les accès"],
      ["Société", `${LEGAL_NAME}, fondée en ${FOUNDING_DATE}`],
      ["Contact", CONTACT_EMAIL],
    ],
    buildTitle: "Ce que nous construisons",
    build: [
      { label: "CRM sur mesure", href: "/systems/custom-crm", text: "Clients, devis et relances au même endroit, avec vos propres étapes." },
      { label: "Stock et achats", href: "/systems/custom-inventory-system", text: "Ce que vous avez, ce qui est réservé et ce qu'il faut commander, sur tous vos sites." },
      { label: "Planning", href: "/systems/custom-scheduling-system", text: "Équipes, interventions, salles et véhicules, avec vos règles." },
      { label: "Espaces clients", href: "/systems/custom-client-portal", text: "Chaque client voit ses commandes, ses fichiers et ses factures sans vous appeler." },
    ],
    notTitle: "Quand nous ne sommes pas le bon choix",
    not: ["Un logiciel du marché convient déjà à votre façon de travailler. Achetez-le ; nous vous le dirons dès le premier appel.", "Une seule personne utilise le fichier et il fait le travail. Gardez-le : nos modèles sont gratuits.", "Il vous faut un logiciel de comptabilité ou de paie. Ces règles changent chaque année : achetez un produit et reliez-le."],
    proofTitle: "Des systèmes qui tournent aujourd'hui",
    proof: [
      { label: "Epidom", href: "/showcases/epidom", text: "Notre propre produit : caisse, stock et équipe, utilisé chaque jour par 12 cafés, boulangeries et restaurants." },
      { label: "Expeditop", href: "/showcases/expeditop", text: "Une marketplace française de transport, passée d'Airtable et n8n à sa propre plateforme." },
      { label: "Toutes les réalisations", href: "/showcases", text: "The Lead Agent en Australie, des entreprises locales en France, et notre application gratuite, Clipbored." },
    ],
    peopleTitle: "Vos interlocuteurs",
    people: [
      { name: "Darwin Prayoga", role: "Fondateur", text: "Dirige chaque projet. A construit Epidom, ainsi que le système de réservation et de caisse de Fadedlines Barbershop à Melbourne." },
      { name: "Evan Cao", role: "Chief Revenue Officer, Paris", text: "À l'origine d'Epidom. Votre contact à Paris, en français ou en anglais." },
      { name: "L'équipe", role: "Bali", text: "Des ingénieurs seniors, gérés à distance, qui travaillent sur votre fuseau horaire." },
    ],
    howTitle: "Comment se passe un projet",
    how: ["Un appel de 30 minutes. Vous montrez le fichier ou la méthode qui vous ralentit.", "Le Blueprint Sprint. Première semaine : un plan et une feuille de route. Deuxième semaine : une démo à essayer.", "Un prix fixe pour la première version, si vous continuez. Elle est en général en ligne six semaines environ après le début.", "Du support et de nouvelles fonctions, aussi longtemps que nécessaire."],
    sprint: "Voir le Blueprint Sprint en détail",
    checkTitle: "Comment nos guides sont faits",
    check: "Nos guides et nos fichiers gratuits sont écrits par ceux qui construisent les systèmes. Les prix viennent des pages des entreprises citées, avec un lien vers chacune. Nous ne publions ni avis, ni chiffres, ni clients inventés, et aucun éditeur ne paie pour apparaître. Les formules des fichiers gratuits sont recalculées par un contrôle automatique avant la mise en ligne.",
    home: "Accueil", crumb: "À propos",
  },
  id: {
    title: "Tentang PRIONATION: software custom untuk bisnis",
    description: "PRIONATION membuat software operasional custom untuk bisnis dengan 20 sampai 200 karyawan di Prancis, Australia, dan Asia Tenggara. Siapa kami dan cara kerjanya.",
    h1: "Apa itu PRIONATION?",
    lead: "PRIONATION adalah perusahaan software yang mengganti spreadsheet dan alat yang terpisah-pisah dengan satu sistem, dibuat untuk bisnis yang memakainya. Kliennya adalah bisnis dengan 20 sampai 200 karyawan yang dipimpin pemiliknya, di Prancis, Australia, dan Asia Tenggara. Setiap proyek dimulai dengan Blueprint Sprint dua minggu seharga €300, yang berakhir dengan demo yang berfungsi.",
    factsTitle: "Faktanya",
    facts: [
      ["Yang kami buat", "CRM, stok, jadwal, dan produksi custom, portal klien, dashboard, dan aplikasi"],
      ["Untuk siapa", "Bisnis dengan 20 sampai 200 karyawan yang berjalan dengan spreadsheet dan terlalu banyak alat"],
      ["Di mana", "Dibangun di Bali, dengan kontak di Paris. Klien di Prancis, Australia, dan Asia Tenggara"],
      ["Bahasa", "Indonesia, Inggris, dan Prancis"],
      ["Langkah pertama", "Blueprint Sprint: dua minggu, €300, dipotong dari biaya proyek"],
      ["Setelah demo", "Harga tetap untuk versi pertama. Anda bisa berhenti setelah sprint"],
      ["Pemilik kode", "Anda: kode, akun, dan semua akses"],
      ["Perusahaan", `${LEGAL_NAME}, berdiri tahun ${FOUNDING_DATE}`],
      ["Kontak", CONTACT_EMAIL],
    ],
    buildTitle: "Yang kami buat",
    build: [
      { label: "CRM custom", href: "/systems/custom-crm", text: "Pelanggan, penawaran, dan tindak lanjut di satu tempat, dengan langkah Anda sendiri." },
      { label: "Stok dan pembelian", href: "/systems/custom-inventory-system", text: "Yang tersedia, yang sudah dipesan, dan yang harus dibeli, di semua lokasi." },
      { label: "Jadwal", href: "/systems/custom-scheduling-system", text: "Karyawan, pekerjaan, ruangan, dan kendaraan, dengan aturan Anda." },
      { label: "Portal klien", href: "/systems/custom-client-portal", text: "Setiap pelanggan melihat pesanan, file, dan invoice tanpa menelepon Anda." },
    ],
    notTitle: "Kapan kami bukan pilihan yang tepat",
    not: ["Aplikasi siap pakai sudah cocok dengan cara kerja Anda. Beli saja; kami akan mengatakannya di panggilan pertama.", "Hanya satu orang memakai filenya dan pekerjaannya beres. Pertahankan: template kami gratis.", "Anda butuh software akuntansi atau penggajian. Aturannya berubah setiap tahun, jadi beli produk lalu hubungkan."],
    proofTitle: "Sistem yang berjalan hari ini",
    proof: [
      { label: "Epidom", href: "/showcases/epidom", text: "Produk kami sendiri: kasir, stok, dan karyawan, dipakai setiap hari oleh 12 kafe, toko roti, dan restoran." },
      { label: "Expeditop", href: "/showcases/expeditop", text: "Marketplace transportasi Prancis, pindah dari Airtable dan n8n ke platformnya sendiri." },
      { label: "Semua studi kasus", href: "/showcases", text: "The Lead Agent di Australia, bisnis lokal di Prancis, dan aplikasi gratis kami, Clipbored." },
    ],
    peopleTitle: "Dengan siapa Anda bekerja",
    people: [
      { name: "Darwin Prayoga", role: "Pendiri", text: "Memimpin setiap proyek. Membangun Epidom serta sistem booking dan kasir Fadedlines Barbershop di Melbourne." },
      { name: "Evan Cao", role: "Chief Revenue Officer, Paris", text: "Pendiri Epidom. Kontak Anda di Paris, dalam bahasa Inggris atau Prancis." },
      { name: "Tim", role: "Bali", text: "Engineer senior, dikelola jarak jauh, bekerja di zona waktu Anda." },
    ],
    howTitle: "Bagaimana proyek berjalan",
    how: ["Panggilan 30 menit. Anda menunjukkan file atau proses yang menghambat.", "Blueprint Sprint. Minggu pertama: blueprint dan roadmap. Minggu kedua: demo yang bisa dicoba.", "Harga tetap untuk versi pertama, kalau Anda ingin lanjut. Biasanya online sekitar enam minggu setelah mulai.", "Dukungan dan fitur baru selama Anda membutuhkannya."],
    sprint: "Lihat detail Blueprint Sprint",
    checkTitle: "Bagaimana panduan kami dibuat",
    check: "Panduan dan file gratis kami ditulis oleh orang yang membangun sistemnya. Harga diambil dari halaman resmi perusahaan yang disebut, dengan tautannya. Kami tidak menerbitkan ulasan, angka, atau klien palsu, dan tidak ada vendor yang membayar untuk tampil. Rumus di file gratis dihitung ulang oleh pemeriksaan otomatis sebelum diterbitkan.",
    home: "Beranda", crumb: "Tentang kami",
  },
};
