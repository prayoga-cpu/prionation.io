import { LocalTime } from "@/components/internal/LocalTime";
import Link from "next/link";
import { listActivity, listLeads } from "@/lib/outreach/notion";
import { isFromClaude } from "@/lib/outreach/types";
import { Badge, Select, btnGhostCls, stackCls, tableWrapCls, tdCls, thCls } from "./ui";

const RESULTS = ["Accepted", "Rejected", "Done", "Error"] as const;
const TONE = { Accepted: "good", Done: "plain", Rejected: "warn", Error: "bad" } as const;

/** The log of what a connected Claude changed, with the leads it brought in. Shown on the Claude page. */
export async function ActivityLog({ result, action }: { result?: string; action?: string }) {
  const [entries, leads] = await Promise.all([
    listActivity({ result: result || undefined, action: action || undefined, limit: 100 }),
    listLeads(),
  ]);
  const claudeLeads = leads.filter((l) => isFromClaude(l.addedVia));
  const scraped = claudeLeads.filter((l) => l.addedVia.includes("scrape")).length;
  const names = new Map(leads.map((l) => [l.id, l.name]));
  const actions = [...new Set(entries.map((e) => e.action))].sort();

  return (
    <section id="activity" className="mt-12">
      <h2 className="mb-1 font-sans font-bold text-[16px] sm:text-[18px]">What Claude changed</h2>
      <p className="mb-4 max-w-[75ch] text-[13px] leading-[1.6] text-soft">
        Every change a connected Claude made here, newest first. {claudeLeads.length} of {leads.length} leads came from Claude ({scraped} found on the web and checked by the scraping gate). Leads the gate refused are listed too, with the reason.
      </p>
      <form method="get" action="/outreach/claude#activity" className="mb-4 grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-center">
        <div className="md:w-[200px]"><Select name="result" options={RESULTS} defaultValue={result} blank="All results" /></div>
        <div className="md:w-[220px]"><Select name="action" options={actions.length ? actions : []} defaultValue={action} blank="All actions" /></div>
        <button type="submit" className={btnGhostCls}>Filter</button>
        <Link href="/outreach/leads?via=Claude" className={btnGhostCls}>Leads from Claude →</Link>
      </form>

      {entries.length === 0 ? (
        <p className="py-8 text-[14px] text-muted">Nothing here yet. Changes made through the Claude connection appear as they happen.</p>
      ) : (
        <div className={tableWrapCls}>
          <table className={stackCls}>
            <thead><tr className="border-b border-line">
              <th className={thCls}>When</th><th className={thCls}>Result</th><th className={thCls}>Action</th><th className={thCls}>What</th><th className={thCls}>By</th><th className={thCls}>Source</th>
            </tr></thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-line align-top last:border-0">
                  <td data-label="When" className={`${tdCls} md:whitespace-nowrap`}><LocalTime value={e.when} /></td>
                  <td data-label="Result" className={tdCls}><span><Badge tone={TONE[e.result as keyof typeof TONE] ?? "plain"}>{e.result || "–"}</Badge></span></td>
                  <td data-wide data-label="Action" className={`${tdCls} md:whitespace-nowrap`}>{e.action}</td>
                  <td data-wide data-label="What" className={tdCls}>
                    {e.leadId && names.has(e.leadId)
                      ? <Link href={`/outreach/leads/${e.leadId}`} className="font-medium text-white hover:text-accent">{e.summary}</Link>
                      : <span className="text-white">{e.summary}</span>}
                    {e.details && (
                      <details className="mt-1">
                        <summary className="cursor-pointer text-[12px] text-muted">Details</summary>
                        <pre className="mt-1 max-w-[70ch] whitespace-pre-wrap break-words font-sans text-[12px] text-muted">{e.details}</pre>
                      </details>
                    )}
                  </td>
                  <td data-label="By" className={tdCls}>{e.by}</td>
                  <td data-label="Source" className={tdCls}>
                    {e.sourceUrl ? <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer" className="break-all text-accent">{new URL(e.sourceUrl).hostname.replace(/^www\./, "")}</a> : "–"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 max-w-[75ch] text-[12px] leading-[1.6] text-muted">Shows the latest 100. Only changes made through the Claude connection are logged here, not what you do in the dashboard. The same list is in Notion under Outreach → Claude activity.</p>
    </section>
  );
}
