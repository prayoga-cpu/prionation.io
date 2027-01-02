"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { TASK_LIMIT, manualWork, type Task, type WorkSettings } from "@/lib/content/free-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Text = {
  title: string; intro: string; tasks: string; task: string; people: string; hours: string; perYear: (v: string) => string;
  settings: Record<keyof WorkSettings, string>; optional: string;
  result: string; hoursYear: string; costYear: string; saved: string;
  payback: (months: string) => string; noPayback: string;
  add: string; remove: string; count: (n: number) => string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; numberLocale: string;
  start: { tasks: Task[]; settings: WorkSettings };
};

const TEXT: Record<string, Text> = {
  en: {
    title: "What manual work costs you in a year", intro: "The tasks and numbers are an example. Replace them with yours, in any one currency. Nothing is sent or saved.",
    tasks: "Work done by hand every week", task: "Task", people: "People", hours: "Hours each, per week", perYear: (v) => `${v} a year`,
    settings: { hour: "Cost of one hour of work", weeks: "Weeks worked per year", share: "Part a system could remove, in % (your estimate)", quote: "Price you were quoted for a system" }, optional: "optional",
    result: "Your result", hoursYear: "Hours a year", costYear: "Cost a year", saved: "Of which a system could remove",
    payback: (m) => `On these numbers, the quoted system pays for itself in about ${m} months, before hosting and maintenance.`, noPayback: "Add a quoted price to see how long it takes to pay for itself.",
    add: "Add a task", remove: "Remove", count: (n) => `${n} of ${TASK_LIMIT} tasks`,
    limitTitle: `That is the limit here: ${TASK_LIMIT} tasks.`, limitBody: "Five tasks are usually enough to see where the money goes. Show us the biggest one: we will tell you whether it is worth automating. To record real hours first, use the free timesheet.", limitFile: "Get the free timesheet",
    caveat: "Hours saved only become money if they are used for something else. Mistakes and late answers are not counted.", numberLocale: "en-GB",
    start: { tasks: [{ name: "Copying orders into the stock file", people: "2", hours: "4" }, { name: "Chasing unpaid invoices", people: "1", hours: "3" }, { name: "Building the weekly report", people: "1", hours: "2" }], settings: { hour: "25", weeks: "46", share: "50", quote: "" } },
  },
  fr: {
    title: "Ce que le travail manuel vous coûte par an", intro: "Les tâches et les chiffres sont un exemple. Remplacez-les par les vôtres, dans une seule devise. Rien n'est envoyé ni enregistré.",
    tasks: "Le travail fait à la main chaque semaine", task: "Tâche", people: "Personnes", hours: "Heures chacune, par semaine", perYear: (v) => `${v} par an`,
    settings: { hour: "Coût d'une heure de travail", weeks: "Semaines travaillées par an", share: "Part qu'un système supprimerait, en % (votre estimation)", quote: "Prix d'un système, d'après votre devis" }, optional: "facultatif",
    result: "Votre résultat", hoursYear: "Heures par an", costYear: "Coût par an", saved: "Dont un système supprimerait",
    payback: (m) => `Avec ces chiffres, le système est remboursé en ${m} mois environ, hors hébergement et maintenance.`, noPayback: "Ajoutez le prix d'un devis pour voir en combien de temps il est remboursé.",
    add: "Ajouter une tâche", remove: "Retirer", count: (n) => `${n} tâches sur ${TASK_LIMIT}`,
    limitTitle: `C'est la limite ici : ${TASK_LIMIT} tâches.`, limitBody: "Cinq tâches suffisent en général pour voir où part l'argent. Montrez-nous la plus lourde : nous vous dirons si elle vaut d'être automatisée. Pour relever d'abord les vraies heures, prenez la feuille d'heures gratuite.", limitFile: "Télécharger la feuille d'heures gratuite",
    caveat: "Les heures gagnées ne deviennent de l'argent que si elles servent à autre chose. Les erreurs et les réponses tardives ne sont pas comptées.", numberLocale: "fr-FR",
    start: { tasks: [{ name: "Recopier les commandes dans le fichier de stock", people: "2", hours: "4" }, { name: "Relancer les factures impayées", people: "1", hours: "3" }, { name: "Préparer le rapport de la semaine", people: "1", hours: "2" }], settings: { hour: "25", weeks: "46", share: "50", quote: "" } },
  },
  id: {
    title: "Biaya pekerjaan manual Anda dalam setahun", intro: "Tugas dan angkanya hanya contoh. Ganti dengan milik Anda, dalam satu mata uang. Tidak ada yang dikirim atau disimpan.",
    tasks: "Pekerjaan manual setiap minggu", task: "Tugas", people: "Orang", hours: "Jam per orang, per minggu", perYear: (v) => `${v} per tahun`,
    settings: { hour: "Biaya satu jam kerja", weeks: "Minggu kerja per tahun", share: "Bagian yang bisa dihilangkan sistem, dalam % (perkiraan Anda)", quote: "Harga sistem dari penawaran" }, optional: "opsional",
    result: "Hasil Anda", hoursYear: "Jam per tahun", costYear: "Biaya per tahun", saved: "Yang bisa dihilangkan sistem",
    payback: (m) => `Dengan angka ini, sistem balik modal dalam sekitar ${m} bulan, belum termasuk hosting dan pemeliharaan.`, noPayback: "Isi harga penawaran untuk melihat berapa lama balik modalnya.",
    add: "Tambah tugas", remove: "Hapus", count: (n) => `${n} dari ${TASK_LIMIT} tugas`,
    limitTitle: `Batas di sini ${TASK_LIMIT} tugas.`, limitBody: "Lima tugas biasanya cukup untuk melihat ke mana uang pergi. Tunjukkan yang terbesar kepada kami: kami beri tahu apakah layak diotomatiskan. Untuk mencatat jam sebenarnya dulu, pakai timesheet gratis.", limitFile: "Unduh timesheet gratis",
    caveat: "Jam yang dihemat baru menjadi uang kalau dipakai untuk hal lain. Kesalahan dan jawaban yang terlambat belum dihitung.", numberLocale: "id-ID",
    start: { tasks: [{ name: "Menyalin pesanan ke file stok", people: "2", hours: "4" }, { name: "Menagih invoice yang belum dibayar", people: "1", hours: "3" }, { name: "Membuat laporan mingguan", people: "1", hours: "2" }], settings: { hour: "40.000", weeks: "48", share: "50", quote: "" } },
  },
};

const SETTINGS: (keyof WorkSettings)[] = ["hour", "weeks", "share", "quote"];

export function ManualWorkTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [tasks, setTasks] = useState(t.start.tasks);
  const [settings, setSettings] = useState(t.start.settings);
  const used = useRef(false);
  const r = manualWork(tasks, settings);
  const fmt = (v: number, digits = 0) => new Intl.NumberFormat(t.numberLocale, { maximumFractionDigits: digits }).format(v);
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "manual-work-cost-calculator", locale });
  };
  const edit = (i: number, patch: Partial<Task>) => {
    touch();
    setTasks((all) => all.map((x, n) => (n === i ? { ...x, ...patch } : x)));
  };

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>

      <h3 className="m-0 mb-2 font-sans font-semibold text-white text-[14px]">{t.tasks}</h3>
      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {tasks.map((x, i) => (
          <li key={i} className="rounded-xl border border-line-soft p-3">
            <div className="flex items-end gap-2">
              <label className="flex-1 min-w-0">
                <span className="block mb-1 text-muted text-[12px]">{t.task} {i + 1}</span>
                <input value={x.name} maxLength={80} onChange={(e) => edit(i, { name: e.target.value })} className={INPUT_CLS} />
              </label>
              {tasks.length > 1 && (
                <button type="button" onClick={() => setTasks(tasks.filter((_, n) => n !== i))} aria-label={`${t.remove} ${x.name || i + 1}`} className={SMALL_BTN}>{t.remove}</button>
              )}
            </div>
            <div className="mt-2 grid grid-cols-[84px_1fr] sm:grid-cols-[120px_200px_1fr] gap-2 items-end">
              <label className="min-w-0">
                <span className="block mb-1 text-muted text-[12px]">{t.people}</span>
                <input inputMode="decimal" autoComplete="off" value={x.people} onChange={(e) => edit(i, { people: e.target.value })} className={`${INPUT_CLS} text-right`} />
              </label>
              <label className="min-w-0">
                <span className="block mb-1 text-muted text-[12px]">{t.hours}</span>
                <input inputMode="decimal" autoComplete="off" value={x.hours} onChange={(e) => edit(i, { hours: e.target.value })} className={`${INPUT_CLS} text-right`} />
              </label>
              <span className="max-sm:col-span-2 text-soft text-[14px] sm:text-right tabular-nums sm:h-9 sm:leading-9">{t.perYear(fmt(r.costs[i]))}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={tasks.length >= TASK_LIMIT} onClick={() => { touch(); setTasks([...tasks, { name: "", people: "1", hours: "" }]); }} className={SMALL_BTN}>{t.add}</button>
        <span className="text-muted text-[12px]">{t.count(tasks.length)}</span>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {SETTINGS.map((k) => (
          <label key={k} className="grid grid-cols-[1fr_116px] gap-3 items-center">
            <span className="text-soft text-[14px] leading-snug">{t.settings[k]}{k === "quote" && <span className="text-muted"> ({t.optional})</span>}</span>
            <input inputMode="decimal" autoComplete="off" value={settings[k]} onChange={(e) => { touch(); setSettings({ ...settings, [k]: e.target.value }); }} className={`${INPUT_CLS} text-right`} />
          </label>
        ))}
      </div>

      <div aria-live="polite" className="mt-5 pt-4 border-t border-line-soft">
        <h3 className="m-0 mb-2 font-sans font-semibold text-white text-[14px]">{t.result}</h3>
        <dl className="m-0 flex flex-col gap-1.5">
          {([[t.hoursYear, r.hours, false], [t.costYear, r.cost, true], [t.saved, r.saved, false]] as const).map(([label, v, strong]) => (
            <div key={label} className="flex items-baseline justify-between gap-3">
              <dt className="text-soft text-[14px]">{label}</dt>
              <dd className={`m-0 tabular-nums text-white ${strong ? "font-semibold text-[16px] sm:text-[20px]" : "text-[14px]"}`}>{fmt(v)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 mb-0 text-white text-[14px] leading-[1.6]">{r.paybackMonths === null ? t.noPayback : t.payback(fmt(r.paybackMonths, 1))}</p>
      </div>
      {tasks.length >= TASK_LIMIT && <ToolLimit tool="manual-work-cost-calculator" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/timesheet-template" />}
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
