import Link from "next/link";
import { requireInternal } from "@/lib/outreach/session";
import { listLeads } from "@/lib/outreach/notion";
import { ADDED_VIA, AUDIENCES, CLIENTS, OUTCOMES, isFromClaude } from "@/lib/outreach/types";
import { addLeadAction } from "../actions";
import { Shell } from "../components/Shell";
import { LeadFields } from "../components/LeadFields";
import { Badge, Notice, PageTitle, Select, btnCls, btnGhostCls, inputCls, outcomeTone, tdCls, thCls } from "../components/ui";

export const dynamic = "force-dynamic";

type Search = { via?: string; client?: string; audience?: string; outcome?: string; q?: string; msg?: string; error?: string };

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireInternal("/outreach/leads");
  const sp = await searchParams;
  const q = (sp.q ?? "").toLowerCase();
  const all = await listLeads();
  const leads = all
    .filter((l) => !sp.client || l.client === sp.client)
    .filter((l) => !sp.audience || l.audience === sp.audience)
    .filter((l) => !sp.via || (sp.via === "Claude" ? isFromClaude(l.addedVia) : l.addedVia === sp.via))
    .filter((l) => !sp.outcome || (l.outcome || "Not contacted") === sp.outcome)
    .filter((l) => !q || `${l.name} ${l.company} ${l.email}`.toLowerCase().includes(q))
    .sort((a, b) => (a.nextFollowUp || "9999").localeCompare(b.nextFollowUp || "9999") || a.name.localeCompare(b.name));

  return (
    <Shell role={user.role}>
      <PageTitle title="Leads" sub={`${leads.length} of ${all.length} shown. Website enquiries arrive here by themselves.`} />
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      <details className="mb-6 rounded-2xl border border-line bg-card">
        <summary className="cursor-pointer px-5 py-4 font-sans font-semibold text-[14px]">+ Add a lead</summary>
        <form action={addLeadAction} className="px-5 pb-5">
          <LeadFields />
          <button type="submit" className={`${btnCls} mt-5`}>Add lead</button>
        </form>
      </details>

      <form method="get" className="mb-4 grid gap-3 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]">
        <input name="q" defaultValue={sp.q} placeholder="Search name, company or email" className={inputCls} />
        <Select name="client" options={CLIENTS} defaultValue={sp.client} blank="All clients" />
        <Select name="audience" options={AUDIENCES} defaultValue={sp.audience} blank="All audiences" />
        <Select name="outcome" options={OUTCOMES} defaultValue={sp.outcome} blank="All outcomes" />
        <Select name="via" options={["Claude", ...ADDED_VIA]} defaultValue={sp.via} blank="All sources" />
        <button type="submit" className={btnGhostCls}>Filter</button>
      </form>

      {leads.length === 0 ? (
        <p className="text-muted text-[14px] py-8">No lead matches. Add one above, or ask Claude to add the ones you found.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full border-collapse">
            <thead><tr className="border-b border-line">
              <th className={thCls}>Lead</th><th className={thCls}>Client</th><th className={thCls}>Aud.</th><th className={thCls}>Market</th><th className={thCls}>Added via</th>
              <th className={thCls}>Channel</th><th className={thCls}>Step</th><th className={thCls}>Next follow-up</th><th className={thCls}>Outcome</th>
            </tr></thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-b border-line/50 last:border-0 hover:bg-white/[0.02]">
                  <td className={tdCls}>
                    <Link href={`/outreach/leads/${l.id}`} className="text-white font-medium hover:text-accent">{l.name}</Link>
                    <br />{[l.role, l.company].filter(Boolean).join(" · ")}
                  </td>
                  <td className={tdCls}>{l.client}</td>
                  <td className={tdCls}>{l.audience}</td>
                  <td className={tdCls}>{l.market}</td>
                  <td className={tdCls}>{l.addedVia ? <Badge tone={isFromClaude(l.addedVia) ? "accent" : "plain"}>{l.addedVia}</Badge> : "–"}</td>
                  <td className={tdCls}>{l.channel}</td>
                  <td className={tdCls}>{l.step || "–"}</td>
                  <td className={tdCls}>{l.nextFollowUp || "–"}</td>
                  <td className={tdCls}>
                    {l.doNotContact ? <Badge tone="bad">Do not contact</Badge> : <Badge tone={outcomeTone(l.outcome)}>{l.outcome || "Not contacted"}</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}
