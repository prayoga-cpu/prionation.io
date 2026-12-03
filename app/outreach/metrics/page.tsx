import { requireInternal } from "@/lib/outreach/session";
import { listLeads } from "@/lib/outreach/notion";
import { byAudience, byChannel, byClient, dueFollowUps, type Row } from "@/lib/outreach/logic";
import { BENCHMARKS, CHANNEL_BENCHMARK } from "@/lib/outreach/benchmarks";
import { AUDIENCES, AUDIENCE_LABEL, CHANNELS, CLIENTS } from "@/lib/outreach/types";
import { Shell } from "../components/Shell";
import { Badge, PageTitle, pct, stackCls, tableWrapCls, tdCls, thCls } from "../components/ui";

export const dynamic = "force-dynamic";

function Table({ first, rows, extra }: { first: string; rows: Row[]; extra?: { head: string; cell: (r: Row) => React.ReactNode } }) {
  return (
    <div className={tableWrapCls}>
      <table className={`${stackCls} stack-3`}>
        <thead><tr className="border-b border-line">
          <th className={thCls}>{first}</th><th className={thCls}>Leads</th><th className={thCls}>Contacted</th><th className={thCls}>Replied</th>
          <th className={thCls}>Reply rate</th><th className={thCls}>Calls, trials, sprints</th>{extra && <th className={thCls}>{extra.head}</th>}
        </tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className="border-b border-line last:border-0">
              <td data-primary className={`${tdCls} text-white`}>{r.key}</td><td data-label="Leads" className={tdCls}>{r.leads}</td><td data-label="Contacted" className={tdCls}>{r.contacted}</td>
              <td data-label="Replied" className={tdCls}>{r.replied}</td><td data-label="Reply rate" className={tdCls}>{pct(r.replyRate)}</td><td data-label="Calls, trials, sprints" className={tdCls}>{r.wins}</td>
              {extra && <td data-label={extra.head} className={tdCls}>{extra.cell(r)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function MetricsPage() {
  const user = await requireInternal("/outreach/metrics");
  const leads = await listLeads();
  const due = dueFollowUps(leads);

  return (
    <Shell role={user.role}>
      <PageTitle title="Metrics" sub="Counted from the Leads list. Reply rate is replies divided by leads contacted. With few leads these rates swing a lot: read them as counts first." />

      <h2 className="mb-3 font-sans font-bold text-[16px] sm:text-[18px]">By channel</h2>
      <Table first="Channel" rows={byChannel(leads, CHANNELS)} extra={{
        head: "Others' average",
        cell: (r) => {
          const b = CHANNEL_BENCHMARK[r.key];
          return b ? <span title={`${b.metric}. ${b.source}`}>{pct(b.value)} <Badge tone={b.type === "Sourced" ? "plain" : "warn"}>{b.type}</Badge></span> : "–";
        },
      }} />

      <h2 className="mt-10 mb-3 font-sans font-bold text-[16px] sm:text-[18px]">By audience</h2>
      <Table first="Audience" rows={byAudience(leads, AUDIENCES).map((r) => ({ ...r, key: `${r.key} · ${AUDIENCE_LABEL[r.key]}` }))} extra={{
        head: "Follow-ups due",
        cell: (r) => due.filter((l) => r.key.startsWith(`${l.audience} `)).length,
      }} />

      <h2 className="mt-10 mb-3 font-sans font-bold text-[16px] sm:text-[18px]">By client</h2>
      <Table first="Client" rows={byClient(leads, CLIENTS)} />

      <h2 className="mt-10 mb-3 font-sans font-bold text-[16px] sm:text-[18px]">Reference numbers</h2>
      <p className="mb-3 max-w-[75ch] text-[13px] text-muted">Other companies&apos; averages from published studies, kept from the outreach workbook. They are not targets. &quot;Estimated&quot; rows have no study behind them.</p>
      <div className={tableWrapCls}>
        <table className={`${stackCls} stack-3`}>
          <thead><tr className="border-b border-line"><th className={thCls}>Channel</th><th className={thCls}>What</th><th className={thCls}>Value</th><th className={thCls}>Kind</th><th className={thCls}>Source</th></tr></thead>
          <tbody>
            {BENCHMARKS.map((b) => (
              <tr key={b.metric} className="border-b border-line last:border-0">
                <td data-primary className={tdCls}>{b.channel}</td><td data-wide data-label="What" className={tdCls}>{b.metric}</td><td data-label="Value" className={`${tdCls} text-white`}>{pct(b.value)}</td>
                <td data-label="Kind" className={tdCls}><span><Badge tone={b.type === "Sourced" ? "plain" : "warn"}>{b.type}</Badge></span></td>
                <td data-wide data-label="Source" className={tdCls}>{b.url ? <a href={b.url} target="_blank" rel="noopener noreferrer" className="text-accent max-sm:inline-block max-sm:py-1.5 max-sm:min-h-8">{b.source}</a> : b.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
