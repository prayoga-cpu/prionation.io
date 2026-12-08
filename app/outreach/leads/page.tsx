import Link from "next/link";
import { requireInternal } from "@/lib/outreach/session";
import { listLeads, listTemplates } from "@/lib/outreach/notion";
import { getMailbox } from "@/lib/outreach/gmail";
import { LEAD_SORT_NAMES, inView, leadMatches, readyDraft, sortLeads } from "@/lib/outreach/logic";
import { ADDED_VIA, AUDIENCES, CLIENTS, MARKETS, OUTCOMES, isFromClaude } from "@/lib/outreach/types";
import { addLeadAction, bulkLeadsAction } from "../actions";
import { BulkForm } from "../components/BulkForm";
import { Shell } from "../components/Shell";
import { LocalTime } from "@/components/internal/LocalTime";
import { LeadFields } from "../components/LeadFields";
import { LeadFilters, type FilterDef } from "../components/LeadFilters";
import { Badge, Notice, PageTitle, Select, btnCls, btnGhostCls, checkCls, inputCls, outcomeTone, stackCls, tableWrapCls, tdCls, thCls } from "../components/ui";
import { SubmitButton } from "../components/SubmitButton";
import { REMEMBERED_PARAMS, viewOf } from "@/lib/ui/view-memory";

export const dynamic = "force-dynamic";

type Search = { show?: string; sort?: string; market?: string; via?: string; client?: string; audience?: string; outcome?: string; draft?: string; q?: string; msg?: string; error?: string };

// The line under the name: role and company, without repeating the name when the lead is a business.
const sub = (l: { name: string; role: string; company: string }) =>
  [l.role, l.company.toLowerCase() === l.name.toLowerCase() ? "" : l.company].filter(Boolean).join(" · ");

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireInternal("/outreach/leads");
  const sp = await searchParams;
  const archivedView = sp.show === "archived";
  const [everything, templates, box] = await Promise.all([listLeads("all"), listTemplates(), getMailbox(user.email).catch(() => null)]);
  // Leads with a draft written ahead of time that is still their next message.
  const ready = new Set(everything.filter((l) => readyDraft(templates, l)).map((l) => l.id));
  const activeCount = inView(everything, "active").length;
  const archivedCount = inView(everything, "archived").length;
  const all = inView(everything, archivedView ? "archived" : "active");
  const leads = sortLeads(all
    .filter((l) => !sp.client || l.client === sp.client)
    .filter((l) => !sp.audience || l.audience === sp.audience)
    .filter((l) => !sp.market || l.market === sp.market)
    .filter((l) => !sp.via || (sp.via === "Claude" ? isFromClaude(l.addedVia) : l.addedVia === sp.via))
    .filter((l) => !sp.outcome || (l.outcome || "Not contacted") === sp.outcome)
    .filter((l) => sp.draft !== "Ready" || ready.has(l.id))
    .filter((l) => leadMatches(l, sp.q ?? "")), sp.sort);
  // The markets to pick from: the usual ones, plus any other that a lead carries.
  const markets = [...new Set([...MARKETS, ...everything.map((l) => l.market).filter(Boolean)])];
  const filterDefs: FilterDef[] = [
    { key: "client", label: "Client", blank: "All clients", options: CLIENTS },
    { key: "audience", label: "Audience", blank: "All audiences", options: AUDIENCES },
    { key: "market", label: "Market", blank: "All markets", options: markets },
    { key: "outcome", label: "Outcome", blank: "All outcomes", options: OUTCOMES },
    { key: "via", label: "Source", blank: "All sources", options: ["Claude", ...ADDED_VIA] },
    { key: "draft", label: "Draft", blank: "Any draft", options: ["Ready"] },
  ];
  const sortName = sp.sort && LEAD_SORT_NAMES.includes(sp.sort as never) ? sp.sort : LEAD_SORT_NAMES[0];
  // Active and Archived are two lists under the same filters: switching keeps the search, the sort and the filters.
  const view = viewOf(new URLSearchParams(Object.entries(sp).filter((e): e is [string, string] => typeof e[1] === "string")).toString(), REMEMBERED_PARAMS["/outreach/leads"]);
  const listHref = (archived: boolean) => `/outreach/leads${[archived ? "show=archived" : "", view].filter(Boolean).map((p, i) => (i ? "&" : "?") + p).join("")}`;

  return (
    <Shell role={user.role}>
      <PageTitle title={archivedView ? "Archived leads" : "Leads"} sub={`${leads.length} of ${all.length} shown, sorted by ${sortName.toLowerCase()}. ${archivedView ? "Archived leads are hidden everywhere else. Restore them, or delete them for good." : "Website enquiries arrive here by themselves."}`} />
      <nav aria-label="Lead list" className="mb-4 flex flex-wrap gap-2">
        {[["Active", activeCount, listHref(false), !archivedView], ["Archived", archivedCount, listHref(true), archivedView]].map(([label, n, href, on]) => (
          <Link key={String(label)} href={String(href)} aria-current={on ? "page" : undefined} className={`${btnGhostCls} ${on ? "!border-accent !text-white" : ""}`}>{label} · {n}</Link>
        ))}
      </nav>
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      {!archivedView && <details className="mb-6 rounded-2xl border border-line bg-card">
        <summary className="flex min-h-[52px] cursor-pointer items-center px-5 font-sans font-semibold text-[14px]">+ Add a lead</summary>
        <form action={addLeadAction} className="px-5 pb-5">
          <LeadFields />
          <SubmitButton className={`${btnCls} mt-5 w-full sm:w-auto`} pending="Adding…">Add lead</SubmitButton>
        </form>
      </details>}

      <LeadFilters
        key={`${archivedView}|${view}`}
        filters={filterDefs}
        values={{ client: sp.client, audience: sp.audience, market: sp.market, outcome: sp.outcome, via: sp.via, draft: sp.draft }}
        q={sp.q}
        sort={sortName}
        sorts={LEAD_SORT_NAMES}
        hidden={archivedView ? { show: "archived" } : {}}
      />

      {leads.length === 0 ? (
        <p className="text-muted text-[14px] py-8">No lead matches. Add one above, or ask Claude to add the ones you found.</p>
      ) : (
        <BulkForm action={bulkLeadsAction} view={archivedView ? "archived" : "active"} total={leads.length} gmail={Boolean(box && !box.broken)}>
        <div className={tableWrapCls}>
          <table className={stackCls}>
            <thead><tr className="border-b border-line">
              <th className={thCls}>Lead</th><th className={thCls}>Added</th><th className={thCls}>Client</th><th className={thCls}>Aud.</th><th className={thCls}>Market</th><th className={thCls}>Added via</th>
              <th className={thCls}>Channel</th><th className={thCls}>Step</th><th className={thCls}>Next follow-up</th><th className={thCls}>Outcome</th>
            </tr></thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-b border-line last:border-0 hover:bg-white/[0.02]">
                  <td data-primary className={tdCls}>
                    <div className="flex items-start gap-3">
                      <label className="-ml-1 flex h-11 w-9 shrink-0 cursor-pointer items-center justify-center sm:h-8" aria-label={`Select ${l.name}`}>
                        <input type="checkbox" name="id" value={l.id} className={checkCls} />
                      </label>
                      <div className="min-w-0">
                        <Link href={`/outreach/leads/${l.id}`} className="inline-block py-2.5 sm:py-1 text-white font-medium hover:text-accent">{l.name}</Link>
                        {ready.has(l.id) && <span className="ml-2 align-middle"><Badge tone="good">Ready</Badge></span>}
                        {sub(l) && <span className="block text-muted">{sub(l)}</span>}
                      </div>
                    </div>
                  </td>
                  <td data-label="Added" className={`${tdCls} whitespace-nowrap`}><LocalTime value={l.addedAt} /></td>
                  <td data-label="Client" className={tdCls}>{l.client}</td>
                  <td data-desktop data-label="Audience" className={tdCls}>{l.audience}</td>
                  <td data-label="Market" className={tdCls}>{l.market || "–"}</td>
                  <td data-label="Added via" className={tdCls}>{l.addedVia ? <span><Badge tone={isFromClaude(l.addedVia) ? "accent" : "plain"}>{l.addedVia}</Badge></span> : "–"}</td>
                  <td data-desktop data-label="Channel" className={tdCls}>{l.channel}</td>
                  <td data-desktop data-label="Step" className={tdCls}>{l.step || "–"}</td>
                  <td data-label="Next follow-up" className={tdCls}>{l.nextFollowUp || "–"}</td>
                  <td data-label="Outcome" className={tdCls}>
                    {l.doNotContact ? <Badge tone="bad">Do not contact</Badge> : <Badge tone={outcomeTone(l.outcome)}>{l.outcome || "Not contacted"}</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </BulkForm>
      )}
    </Shell>
  );
}
