// Text and document layout of the brief builder on
// /guides/scope-system-to-replace-spreadsheets. The six parts are the six parts
// the guide describes. The placeholders follow the guide's own clear example.
import type { DocxBlock } from "./docx";

export const BRIEF_PARTS = ["job", "people", "data", "tools", "rules", "date"] as const;
export type BriefPart = (typeof BRIEF_PARTS)[number];
export type Brief = Partial<Record<BriefPart | "business", string>>;

export type BriefText = {
  title: string;
  intro: string;
  business: string;
  parts: Record<BriefPart, { label: string; hint: string; example: string }>;
  progress: (n: number) => string;
  download: string;
  copy: string;
  status: Record<"downloaded" | "copied" | "failed", string>;
  cta: string;
  doc: { title: string; missing: string; ask: string; questions: string[]; note: string; file: string };
};

export const BRIEF_TEXT: Record<string, BriefText> = {
  en: {
    title: "Write your brief here, download it in Word",
    intro: "Answer in your own words, one or two sentences each. The Word file is made in your browser: nothing you type is sent to us or saved.",
    business: "Your business (optional)",
    parts: {
      job: { label: "The job", hint: "What happens today, from the first step to the last.", example: "Orders arrive by WhatsApp. The office types each one into the orders sheet, then again into the delivery plan." },
      people: { label: "The people", hint: "Who does each step, how many, and on which device.", example: "Two people in the office on computers, eight drivers on phones." },
      data: { label: "The data", hint: "Which files the job uses, and which one is right when two disagree.", example: "The orders sheet and the delivery plan. The orders sheet is the right one." },
      tools: { label: "The tools", hint: "What the system must keep working with.", example: "It must keep sending invoices to our accounting tool." },
      rules: { label: "The rules", hint: "What must never happen.", example: "No delivery without a signature. No price below cost." },
      date: { label: "The date", hint: "When it matters, and why.", example: "Before our busy season in March." },
    },
    progress: (n) => (n === 6 ? "All six parts are filled in. Your brief is ready to send." : `${n} of 6 parts filled in. You can download now and finish in Word.`),
    download: "Download the Word file",
    copy: "Copy the text",
    status: {
      downloaded: "Your brief is in your downloads. Send the same page to every developer you ask.",
      copied: "Copied. Paste it into an email or a message.",
      failed: "Your browser blocked the copy. Download the Word file instead.",
    },
    cta: "Get a working demo of it in two weeks",
    doc: {
      title: "Software project brief",
      missing: "To complete",
      ask: "Questions for each developer",
      questions: [
        "What will I see working, and after how many days?",
        "What is in the first version, and what is left for later?",
        "What is the fixed price, and what would change it?",
        "What do maintenance and hosting cost each year?",
        "Who owns the code, the accounts and the data?",
      ],
      note: "Template: prionation.io",
      file: "software-brief",
    },
  },
  fr: {
    title: "Rédigez votre cahier des charges ici, téléchargez-le en Word",
    intro: "Répondez avec vos mots, une ou deux phrases par partie. Le fichier Word est créé dans votre navigateur : rien de ce que vous écrivez n'est envoyé ni enregistré.",
    business: "Votre entreprise (facultatif)",
    parts: {
      job: { label: "Le travail à améliorer", hint: "Ce qui se passe aujourd'hui, de la première étape à la dernière.", example: "Les commandes arrivent par WhatsApp. Le bureau saisit chacune dans le tableau des commandes, puis encore dans le plan de livraison." },
      people: { label: "Les personnes", hint: "Qui fait chaque étape, combien ils sont, et sur quel appareil.", example: "Deux personnes au bureau sur ordinateur, huit livreurs sur téléphone." },
      data: { label: "Les données", hint: "Les fichiers utilisés, et celui qui fait foi quand deux se contredisent.", example: "Le tableau des commandes et le plan de livraison. Le tableau des commandes fait foi." },
      tools: { label: "Les outils", hint: "Ce avec quoi le système doit continuer à fonctionner.", example: "Il doit continuer à envoyer les factures à notre logiciel de comptabilité." },
      rules: { label: "Les règles", hint: "Ce qui ne doit jamais arriver.", example: "Pas de livraison sans signature. Pas de prix sous le coût de revient." },
      date: { label: "La date", hint: "Quand c'est important, et pourquoi.", example: "Avant notre haute saison en mars." },
    },
    progress: (n) => (n === 6 ? "Les six parties sont remplies. Votre cahier des charges est prêt à envoyer." : `${n} partie${n > 1 ? "s" : ""} sur 6. Vous pouvez télécharger maintenant et finir dans Word.`),
    download: "Télécharger le fichier Word",
    copy: "Copier le texte",
    status: {
      downloaded: "Votre cahier des charges est dans vos téléchargements. Envoyez la même page à chaque prestataire.",
      copied: "Copié. Collez-le dans un e-mail ou un message.",
      failed: "Votre navigateur a bloqué la copie. Téléchargez plutôt le fichier Word.",
    },
    cta: "En voir une démo fonctionnelle en deux semaines",
    doc: {
      title: "Cahier des charges logiciel",
      missing: "À compléter",
      ask: "Questions à poser à chaque prestataire",
      questions: [
        "Que verrai-je fonctionner, et au bout de combien de jours ?",
        "Que contient la première version, et qu'est-ce qui est remis à plus tard ?",
        "Quel est le prix fixe, et qu'est-ce qui le ferait changer ?",
        "Combien coûtent la maintenance et l'hébergement chaque année ?",
        "À qui appartiennent le code, les comptes et les données ?",
      ],
      note: "Modèle : prionation.io",
      file: "cahier-des-charges-logiciel",
    },
  },
  id: {
    title: "Tulis brief Anda di sini, unduh dalam format Word",
    intro: "Jawab dengan kata-kata Anda sendiri, satu atau dua kalimat per bagian. File Word dibuat di browser Anda: tidak ada yang dikirim atau disimpan.",
    business: "Bisnis Anda (opsional)",
    parts: {
      job: { label: "Pekerjaan", hint: "Apa yang terjadi hari ini, dari langkah pertama sampai terakhir.", example: "Pesanan masuk lewat WhatsApp. Kantor mengetiknya ke sheet pesanan, lalu sekali lagi ke rencana pengiriman." },
      people: { label: "Orang", hint: "Siapa mengerjakan setiap langkah, berapa orang, dan pakai perangkat apa.", example: "Dua orang di kantor dengan komputer, delapan sopir dengan ponsel." },
      data: { label: "Data", hint: "File yang dipakai, dan mana yang dianggap benar jika dua file berbeda.", example: "Sheet pesanan dan rencana pengiriman. Sheet pesanan yang dianggap benar." },
      tools: { label: "Tool", hint: "Yang harus tetap terhubung dengan sistem.", example: "Harus tetap mengirim faktur ke software akuntansi kami." },
      rules: { label: "Aturan", hint: "Yang tidak boleh terjadi.", example: "Tidak ada pengiriman tanpa tanda tangan. Tidak ada harga di bawah modal." },
      date: { label: "Tanggal", hint: "Kapan ini penting, dan mengapa.", example: "Sebelum musim ramai kami di bulan Maret." },
    },
    progress: (n) => (n === 6 ? "Keenam bagian sudah terisi. Brief Anda siap dikirim." : `${n} dari 6 bagian terisi. Anda bisa mengunduh sekarang dan melanjutkan di Word.`),
    download: "Unduh file Word",
    copy: "Salin teks",
    status: {
      downloaded: "Brief Anda ada di folder unduhan. Kirim halaman yang sama ke setiap developer.",
      copied: "Tersalin. Tempel di email atau pesan.",
      failed: "Browser Anda memblokir penyalinan. Unduh file Word saja.",
    },
    cta: "Lihat demo yang berfungsi dalam dua minggu",
    doc: {
      title: "Brief proyek software",
      missing: "Perlu dilengkapi",
      ask: "Pertanyaan untuk setiap developer",
      questions: [
        "Apa yang bisa saya lihat berfungsi, dan setelah berapa hari?",
        "Apa isi versi pertama, dan apa yang ditunda?",
        "Berapa harga tetapnya, dan apa yang bisa mengubahnya?",
        "Berapa biaya pemeliharaan dan hosting setiap tahun?",
        "Siapa pemilik kode, akun, dan datanya?",
      ],
      note: "Template: prionation.io",
      file: "brief-software",
    },
  },
};

const val = (b: Brief, k: keyof Brief) => (b[k] ?? "").trim();

export function filledParts(b: Brief): number {
  return BRIEF_PARTS.filter((k) => val(b, k)).length;
}

export function briefBlocks(b: Brief, t: BriefText): DocxBlock[] {
  const business = val(b, "business");
  return [
    { style: "Title", text: business ? `${t.doc.title} · ${business}` : t.doc.title },
    ...BRIEF_PARTS.flatMap((k, i): DocxBlock[] => [
      { style: "Heading1", text: `${i + 1}. ${t.parts[k].label}` },
      val(b, k) ? { style: "Normal", text: val(b, k) } : { style: "Note", text: `[${t.doc.missing}] ${t.parts[k].hint}` },
    ]),
    { style: "Heading1", text: t.doc.ask },
    ...t.doc.questions.map((q): DocxBlock => ({ style: "Normal", text: `• ${q}` })),
    { style: "Note", text: t.doc.note },
  ];
}

export function briefPlainText(b: Brief, t: BriefText): string {
  return briefBlocks(b, t)
    .map((x) => (x.style === "Heading1" ? `\n${x.text}` : x.text))
    .join("\n");
}

// "Boulangerie Été & Fils" → "cahier-des-charges-logiciel-boulangerie-ete-fils.docx"
export function briefFileName(b: Brief, t: BriefText): string {
  const slug = val(b, "business")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40)
    .replace(/^-|-$/g, "");
  return `${t.doc.file}${slug ? `-${slug}` : ""}.docx`;
}
