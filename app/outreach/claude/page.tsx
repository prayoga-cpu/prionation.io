import { LocalTime } from "@/components/internal/LocalTime";
import { requireInternal } from "@/lib/outreach/session";
import { listGrants } from "@/lib/outreach/oauth";
import { SITE_URL } from "@/lib/seo/site";
import { revokeClaudeAction } from "../actions";
import { Shell } from "../components/Shell";
import { CopyButton } from "../components/CopyButton";
import { ActivityLog } from "../components/ActivityLog";
import { Card, Eyebrow, Notice, PageTitle, btnGhostCls, stackCls, tableWrapCls, tdCls, thCls } from "../components/ui";
import { SubmitButton } from "../components/SubmitButton";

export const dynamic = "force-dynamic";

const URL_ = `${SITE_URL}/api/mcp`;
const CLI = `claude mcp add --transport http prionation-outreach ${URL_}`;

const ASKS = [
  "What needs doing in outreach today?",
  "Draft the next message for each follow-up that is due, one at a time, and wait for me to say I sent it before you record it.",
  "I just talked to [name] from [company]. Add them as a lead and note what they said.",
  "Read our newest guide and write a LinkedIn draft in the founder voice, in English and in French. Save both as drafts.",
];

export default async function ClaudePage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string; result?: string; action?: string }> }) {
  const user = await requireInternal("/outreach/claude");
  const sp = await searchParams;
  const grants = await listGrants();

  return (
    <Shell role={user.role}>
      <PageTitle title="Claude" sub="Connect your own Claude account to this workspace. Claude can then read the leads, prepare messages, record what you sent and write post drafts. It cannot send or publish anything: you do that, and it keeps the records." />
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card>
          <Eyebrow>Connect in claude.ai or the desktop app</Eyebrow>
          <ol className="mt-4 list-decimal pl-5 text-[14px] text-soft leading-[1.7]">
            <li>In Claude, open Settings, then Connectors, then &quot;Add custom connector&quot;.</li>
            <li>Give it a name (for example &quot;PRIONATION Outreach&quot;) and paste this address:</li>
          </ol>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <code className="rounded-lg border border-line bg-black/30 px-3 py-2 text-[13px] text-white break-all">{URL_}</code>
            <CopyButton text={URL_} label="Copy" />
          </div>
          <ol start={3} className="mt-3 list-decimal pl-5 text-[14px] text-soft leading-[1.7]">
            <li>Press Connect. A page of this dashboard opens: sign in with your emailed code if asked, then press Allow.</li>
            <li>In a chat, switch the connector on, and ask.</li>
          </ol>
          <p className="mt-4 text-[12px] text-muted leading-[1.6]">Each person connects their own Claude account with their own sign-in here. On a Team or Enterprise plan, an owner adds the connector once for the organisation, then each member presses Connect.</p>
        </Card>

        <Card>
          <Eyebrow>Connect in Claude Code</Eyebrow>
          <p className="mt-4 text-[14px] text-soft leading-[1.7]">Run this once in a terminal, then type <code className="text-white">/mcp</code> inside Claude Code and choose to authenticate.</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <code className="rounded-lg border border-line bg-black/30 px-3 py-2 text-[12px] text-white break-all">{CLI}</code>
            <CopyButton text={CLI} label="Copy" />
          </div>
          <div className="mt-6">
            <Eyebrow>Things to ask</Eyebrow>
            <ul className="mt-3 flex flex-col gap-2 text-[13px] text-soft leading-[1.55]">
              {ASKS.map((a) => <li key={a} className="border-l-2 border-line pl-3">{a}</li>)}
            </ul>
          </div>
        </Card>
      </div>

      <h2 className="mt-10 mb-3 font-sans font-bold text-[16px] sm:text-[18px]">Connected</h2>
      {grants.length === 0 ? (
        <p className="text-[14px] text-muted">No Claude account is connected yet.</p>
      ) : (
        <div className={tableWrapCls}>
          <table className={stackCls}>
            <thead><tr className="border-b border-line">
              <th className={thCls}>App</th><th className={thCls}>Signed in as</th><th className={thCls}>Connected</th><th className={thCls}>Last used</th><th className={thCls}></th>
            </tr></thead>
            <tbody>
              {grants.map((g) => (
                <tr key={g.id} className="border-b border-line last:border-0">
                  <td data-primary className={`${tdCls} text-white`}>{g.client_name}</td>
                  <td data-wide data-label="Signed in as" className={tdCls}>{g.email} ({g.role.toUpperCase()})</td>
                  <td data-label="Connected" className={tdCls}><LocalTime value={g.createdAt} /></td>
                  <td data-label="Last used" className={tdCls}><LocalTime value={g.lastUsed} /></td>
                  <td data-nolabel data-wide className={tdCls}>
                    <form action={revokeClaudeAction}><input type="hidden" name="id" value={g.id} /><SubmitButton className={btnGhostCls} pending="Removing…">Remove</SubmitButton></form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 max-w-[75ch] text-[12px] text-muted leading-[1.6]">A connection that is not used for 30 days ends by itself. &quot;Last used&quot; is the last time Claude renewed its access, about once an hour while it is in use. Removing a connection takes effect on Claude&apos;s next request.</p>
      <ActivityLog result={sp.result} action={sp.action} />
    </Shell>
  );
}
