"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { CRITERIA_LIMIT, VENDORS, bestVendor, compareVendors, type Criterion, type Importance } from "@/lib/content/free-tools";
import { INPUT_CLS, SMALL_BTN, ToolLimit } from "./ToolLimit";

type Text = {
  title: string; intro: string; vendor: string; criterion: string; importanceLabel: string; importance: Record<Importance, string>;
  scoreFor: (c: string, v: string) => string; result: string; missing: (list: string) => string; best: (v: string) => string; noBest: string; tie: string;
  add: string; remove: string; count: (n: number) => string;
  limitTitle: string; limitBody: string; limitFile: string; caveat: string; names: string[]; criteria: [string, Importance, number[]][]; numberLocale: string;
};

const TEXT: Record<string, Text> = {
  en: {
    title: "Compare three software products", intro: "Name your three products, then score each line from 0 (no) to 5 (perfect). The scores shown are an example. Nothing is sent or saved.",
    vendor: "Product", criterion: "What it must do", importanceLabel: "Importance", importance: { 1: "Nice to have", 2: "Important", 3: "Must have" },
    scoreFor: (c, v) => `Score of ${v} for: ${c}`, result: "Result", missing: (l) => `Ruled out, misses: ${l}`,
    best: (v) => `${v} scores highest without missing a must-have.`, noBest: "Every product misses a must-have. Check whether it is really one, or look at a system built for that need.", tie: "Two products are level. Let price, or the people you will deal with, decide.",
    add: "Add a line", remove: "Remove", count: (n) => `${n} of ${CRITERIA_LIMIT} lines`,
    limitTitle: `That is the limit here: ${CRITERIA_LIMIT} lines.`, limitBody: "For 40 lines, four vendors and the cost over three years, take the free Excel file. If no product passes your must-haves, tell us which one they all miss.", limitFile: "Get the free Excel file",
    caveat: "A must-have needs at least 3 out of 5. Score during the demo, on a real example from your business.", numberLocale: "en-GB",
    names: ["Product A", "Product B", "Product C"],
    criteria: [["Handles our orders, exceptions included", 3, [4, 4, 3]], ["Exports all our data at any time", 3, [4, 1, 5]], ["Connects to our accounting", 2, [3, 4, 4]], ["Works well on a phone", 2, [3, 5, 4]], ["Our team learns it in a day", 1, [4, 4, 3]]],
  },
  fr: {
    title: "Comparez trois logiciels", intro: "Nommez vos trois logiciels, puis notez chaque ligne de 0 (non) à 5 (parfait). Les notes affichées sont un exemple. Rien n'est envoyé ni enregistré.",
    vendor: "Logiciel", criterion: "Ce qu'il doit faire", importanceLabel: "Importance", importance: { 1: "Un plus", 2: "Important", 3: "Indispensable" },
    scoreFor: (c, v) => `Note de ${v} pour : ${c}`, result: "Résultat", missing: (l) => `Éliminé, il lui manque : ${l}`,
    best: (v) => `${v} a la meilleure note, sans manquer un indispensable.`, noBest: "Tous manquent un indispensable. Vérifiez qu'il l'est vraiment, ou étudiez un système construit pour ce besoin.", tie: "Deux logiciels sont à égalité. Le prix ou vos interlocuteurs feront la différence.",
    add: "Ajouter une ligne", remove: "Retirer", count: (n) => `${n} lignes sur ${CRITERIA_LIMIT}`,
    limitTitle: `C'est la limite ici : ${CRITERIA_LIMIT} lignes.`, limitBody: "Pour 40 lignes, quatre fournisseurs et le coût sur trois ans, prenez le fichier Excel gratuit. Si aucun logiciel ne passe vos indispensables, dites-nous lequel leur manque à tous.", limitFile: "Télécharger le fichier Excel gratuit",
    caveat: "Un indispensable demande au moins 3 sur 5. Notez pendant la démonstration, sur un vrai exemple de votre entreprise.", numberLocale: "fr-FR",
    names: ["Logiciel A", "Logiciel B", "Logiciel C"],
    criteria: [["Gère nos commandes, exceptions comprises", 3, [4, 4, 3]], ["Exporte toutes nos données à tout moment", 3, [4, 1, 5]], ["Se connecte à notre comptabilité", 2, [3, 4, 4]], ["Fonctionne bien sur téléphone", 2, [3, 5, 4]], ["S'apprend en une journée", 1, [4, 4, 3]]],
  },
  id: {
    title: "Bandingkan tiga software", intro: "Tulis nama tiga software, lalu beri nilai tiap baris dari 0 (tidak) sampai 5 (sempurna). Nilai yang tampil hanya contoh. Tidak ada yang dikirim atau disimpan.",
    vendor: "Software", criterion: "Yang harus bisa dilakukan", importanceLabel: "Tingkat kepentingan", importance: { 1: "Nilai tambah", 2: "Penting", 3: "Wajib" },
    scoreFor: (c, v) => `Nilai ${v} untuk: ${c}`, result: "Hasil", missing: (l) => `Gugur, tidak memenuhi: ${l}`,
    best: (v) => `${v} mendapat nilai tertinggi tanpa melewatkan syarat wajib.`, noBest: "Semua gagal di syarat wajib. Periksa apakah syarat itu memang wajib, atau pertimbangkan sistem yang dibuat untuk kebutuhan itu.", tie: "Dua software seimbang. Biarkan harga atau orang yang akan melayani Anda yang menentukan.",
    add: "Tambah baris", remove: "Hapus", count: (n) => `${n} dari ${CRITERIA_LIMIT} baris`,
    limitTitle: `Batas di sini ${CRITERIA_LIMIT} baris.`, limitBody: "Untuk 40 baris, empat vendor, dan biaya tiga tahun, pakai file Excel gratis. Kalau tidak ada software yang lolos syarat wajib, beri tahu kami syarat mana yang gagal di semuanya.", limitFile: "Unduh file Excel gratis",
    caveat: "Syarat wajib butuh nilai minimal 3 dari 5. Beri nilai saat demo, dengan contoh nyata dari usaha Anda.", numberLocale: "id-ID",
    names: ["Software A", "Software B", "Software C"],
    criteria: [["Menangani pesanan kami, termasuk pengecualian", 3, [4, 4, 3]], ["Bisa mengekspor semua data kapan saja", 3, [4, 1, 5]], ["Terhubung ke pembukuan kami", 2, [3, 4, 4]], ["Nyaman dipakai di ponsel", 2, [3, 5, 4]], ["Bisa dipelajari tim dalam sehari", 1, [4, 4, 3]]],
  },
};

const SELECT_CLS = `${INPUT_CLS} cursor-pointer [&>option]:bg-card [&>option]:text-white`;

export function SoftwareComparisonTool({ locale }: { locale: string }) {
  const t = TEXT[locale] ?? TEXT.en;
  const [names, setNames] = useState(t.names);
  const [criteria, setCriteria] = useState<Criterion[]>(() => t.criteria.map(([label, importance, scores]) => ({ label, importance, scores })));
  const used = useRef(false);
  const results = compareVendors(criteria);
  const best = bestVendor(results);
  const left = results.filter((r) => r.score !== null && r.missed.length === 0).length;
  const name = (v: number) => names[v].trim() || t.names[v];
  const pct = (v: number) => new Intl.NumberFormat(t.numberLocale, { style: "percent", maximumFractionDigits: 0 }).format(v);
  const touch = () => {
    if (used.current) return;
    used.current = true;
    trackEvent("tool_use", { tool: "software-comparison-tool", locale });
  };
  const edit = (i: number, patch: Partial<Criterion>) => {
    touch();
    setCriteria((all) => all.map((c, n) => (n === i ? { ...c, ...patch } : c)));
  };

  return (
    <div className="bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 md:p-7">
      <h2 className="m-0 font-sans font-bold text-white text-[16px] sm:text-[20px]">{t.title}</h2>
      <p className="mt-1 mb-4 text-soft text-[14px] leading-[1.6]">{t.intro}</p>

      <div className="grid grid-cols-3 gap-2 mb-3">
        {names.map((n, v) => (
          <label key={v} className="min-w-0">
            <span className="block mb-1 text-muted text-[12px]">{t.vendor} {v + 1}</span>
            <input value={n} maxLength={30} onChange={(e) => { touch(); setNames(names.map((x, i) => (i === v ? e.target.value : x))); }} className={INPUT_CLS} />
          </label>
        ))}
      </div>

      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {criteria.map((c, i) => (
          <li key={i} className="rounded-xl border border-line-soft p-3">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_260px] gap-2">
              <label className="min-w-0">
                <span className="block mb-1 text-muted text-[12px]">{t.criterion}</span>
                <input value={c.label} maxLength={80} onChange={(e) => edit(i, { label: e.target.value })} className={INPUT_CLS} />
              </label>
              <div className="flex items-end gap-2">
                <label className="flex-1 min-w-0">
                  <span className="block mb-1 text-muted text-[12px]">{t.importanceLabel}</span>
                  <select value={c.importance} onChange={(e) => edit(i, { importance: Number(e.target.value) as Importance })} className={SELECT_CLS}>
                    {([3, 2, 1] as const).map((k) => <option key={k} value={k}>{t.importance[k]}</option>)}
                  </select>
                </label>
                {criteria.length > 1 && (
                  <button type="button" onClick={() => { touch(); setCriteria(criteria.filter((_, n) => n !== i)); }} aria-label={`${t.remove}: ${c.label || i + 1}`} className={SMALL_BTN}>{t.remove}</button>
                )}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {c.scores.map((s, v) => (
                <label key={v} className="min-w-0">
                  <span className="block mb-1 text-muted text-[12px] truncate">{name(v)}</span>
                  <select aria-label={t.scoreFor(c.label || String(i + 1), name(v))} value={s ?? ""} onChange={(e) => edit(i, { scores: c.scores.map((x, k) => (k === v ? (e.target.value === "" ? null : Number(e.target.value)) : x)) })} className={SELECT_CLS}>
                    <option value="">–</option>
                    {[0, 1, 2, 3, 4, 5].map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={criteria.length >= CRITERIA_LIMIT} onClick={() => { touch(); setCriteria([...criteria, { label: "", importance: 2, scores: Array(VENDORS).fill(null) }]); }} className={SMALL_BTN}>{t.add}</button>
        <span className="text-muted text-[12px]">{t.count(criteria.length)}</span>
      </div>

      <div aria-live="polite" className="mt-5 pt-4 border-t border-line-soft">
        <h3 className="m-0 mb-2 font-sans font-semibold text-white text-[14px]">{t.result}</h3>
        <ul className="list-none p-0 m-0 flex flex-col gap-2">
          {results.map((r, v) => (
            <li key={v}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-soft text-[14px] min-w-0 truncate">{name(v)}</span>
                <span className={`tabular-nums text-[16px] ${v === best ? "font-semibold text-white" : "text-soft"}`}>{r.score === null ? "–" : pct(r.score)}</span>
              </div>
              {r.missed.length > 0 && <p className="m-0 text-red-400 text-[12px] leading-snug">{t.missing(r.missed.filter(Boolean).join(", ") || "–")}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-3 mb-0 text-white text-[14px] leading-[1.6]">{results.every((r) => r.score === null) ? "" : best !== null ? t.best(name(best)) : left === 0 ? t.noBest : t.tie}</p>
      </div>
      {criteria.length >= CRITERIA_LIMIT && <ToolLimit tool="software-comparison-tool" title={t.limitTitle} body={t.limitBody} file={t.limitFile} fileHref="/templates/vendor-comparison-template" />}
      <p className="mt-3 mb-0 text-muted text-[12px] leading-snug">{t.caveat}</p>
    </div>
  );
}
