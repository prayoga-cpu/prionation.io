import Link from "next/link";
import { requireInternal } from "@/lib/outreach/session";
import { listLeads, listTemplates, listTouches } from "@/lib/outreach/notion";
import { dueFollowUps, nextTemplate, repliesWaiting, sentThisWeek, today } from "@/lib/outreach/logic";
import { WEEKLY_TARGETS } from "@/lib/outreach/benchmarks";
import { Shell } from "./components/Shell";
import { Badge, Card, Eyebrow, PageTitle, tdCls, thCls } from "./components/ui";

export const dynamic = "force-dynamic";

export default async function OutreachToday() {
  const user = await requireInternal();
  const [leads, templates, touches] = await Promise.all([listLeads(), listTemplates(), listTouches()]);
  const due = dueFollowUps(leads);
  const replies = repliesWaiting(leads);
  const sent = sentThisWeek(touches);
  const notStarted = leads.filter((l) => (!l.outcome || l.outcome === "Not contacted") && !l.doNotContact).length;
  const on = today();

  return (
    <Shell role={user.role}>
      <PageTitle title="Today" sub="Who to write to now, who answered, and how this week is going." />

      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Follow-ups due", due.length],
          ["Replies waiting for you", replies.length],
          ["Leads not contacted yet", notStarted],
          ["Leads in total", leads.length],
        ].map(([label, value]) => (
          <Card key={label}>
            <Eyebrow>{label}</Eyebrow>
            <p className="mt-3 font-sans font-extrabold text-[30px] leading-none">{value}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-10 mb-3 font-sans font-bold text-[18px]">Follow-ups due</h2>
      {due.length === 0 ? (
        <p className="text-muted text-[14px]">Nothing is due. New leads come from the <Link href="/outreach/searches" className="text-accent">saved searches</Link>.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full border-collapse">
            <thead><tr className="border-b border-line">
              <th className={thCls}>Lead</th><th className={thCls}>Client</th><th className={thCls}>Channel</th>
              <th className={thCls}>Due</th><th className={thCls}>Next message</th>
            </tr></thead>
            <tbody>
              {due.map((l) => {
                const next = nextTemplate(templates, l);
                return (
                  <tr key={l.id} className="border-b border-line/50 last:border-0">
                    <td className={tdCls}><Link href={`/outreach/leads/${l.id}`} className="text-white font-medium hover:text-accent">{l.name}</Link><br />{l.company}</td>
                    <td className={tdCls}>{l.client}</td>
                    <td className={tdCls}>{l.channel}</td>
                    <td className={tdCls}>{l.nextFollowUp < on ? <Badge tone="bad">late · {l.nextFollowUp}</Badge> : <Badge tone="warn">today</Badge>}</td>
                    <td className={tdCls}>{next ? `${next.code} · ${next.step}` : "End of the sequence"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-10 mb-3 font-sans font-bold text-[18px]">Replies waiting for you</h2>
      {replies.length === 0 ? (
        <p className="text-muted text-[14px]">No unanswered replies.</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {replies.map((l) => (
            <li key={l.id}>
              <Link href={`/outreach/leads/${l.id}`} className="block rounded-xl border border-line px-4 py-3 hover:border-accent-30">
                <span className="text-white font-medium">{l.name}</span> <span className="text-muted text-[13px]">· {l.company} · {l.channel}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-10 mb-3 font-sans font-bold text-[18px]">This week</h2>
      <div className="grid gap-3 sm:grid-cols-5">
        {WEEKLY_TARGETS.map((w) => (
          <Card key={w.channel}>
            <Eyebrow>{w.channel}</Eyebrow>
            <p className="mt-3 font-sans font-extrabold text-[24px] leading-none">{sent[w.channel] ?? 0}</p>
            <p className="mt-2 text-[12px] text-muted leading-[1.4]">sent since Monday. Plan: {w.target}.</p>
          </Card>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-muted">LinkedIn: stay under about 100 connection requests a week to avoid restrictions.</p>
    </Shell>
  );
}
