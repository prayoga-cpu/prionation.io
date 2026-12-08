import type { ReactNode } from "react";
import Link from "next/link";
import { LocalTime } from "@/components/internal/LocalTime";
import { requireInternal } from "@/lib/outreach/session";
import { fromFor, getMailbox, gmailConfigured, isPaused, listMailboxes, listQueue, type QueueItem } from "@/lib/outreach/gmail";
import { CLIENTS } from "@/lib/outreach/types";
import { gmailCommandAction } from "../actions";
import { Shell } from "../components/Shell";
import { SubmitButton } from "../components/SubmitButton";
import { Badge, Card, Eyebrow, Notice, PageTitle, btnCls, btnGhostCls, inputCls, stackCls, tableWrapCls, tdCls, thCls } from "../components/ui";

export const dynamic = "force-dynamic";

// Sending from your own Gmail: connect it, choose the address each client's
// emails go out from, and watch the queue of emails you approved on the Leads
// page. The job behind it is lib/outreach/gmail.ts (tick, every minute).

const STATUS_TONE: Record<QueueItem["status"], "plain" | "good" | "bad" | "warn"> = { queued: "plain", sent: "good", failed: "bad", skipped: "warn" };
const ORDER: Record<QueueItem["status"], number> = { queued: 0, failed: 1, sent: 2, skipped: 2 };

function Command({ command, children, pending, primary = false, confirm, extra }: {
  command: string; children: ReactNode; pending: string; primary?: boolean; confirm?: string; extra?: Record<string, string>;
}) {
  return (
    <form action={gmailCommandAction}>
      {Object.entries(extra ?? {}).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <SubmitButton name="command" value={command} pending={pending} confirm={confirm} className={primary ? btnCls : btnGhostCls}>{children}</SubmitButton>
    </form>
  );
}

// A plain GET form, not a <Link>: the address answers with a redirect to Google's sign-in, which needs a full page load.
function ConnectButton({ children }: { children: ReactNode }) {
  return <form action="/api/outreach/gmail/connect" method="get"><button type="submit" className={btnCls}>{children}</button></form>;
}

export default async function SendingPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const user = await requireInternal("/outreach/sending");
  const sp = await searchParams;
  const configured = gmailConfigured();
  const [box, boxes, queue, paused] = await Promise.all([getMailbox(user.email), listMailboxes(), listQueue(), isPaused()]);
  const others = boxes.filter((b) => b.user !== user.email.toLowerCase());
  const count = (s: QueueItem["status"]) => queue.filter((i) => i.status === s).length;
  const items = [...queue].sort((a, b) => ORDER[a.status] - ORDER[b.status] || (a.status === "queued" ? 0 : (b.doneAt ?? "").localeCompare(a.doneAt ?? "")));
  const queued = count("queued");
  // Each mailbox sends one a minute, side by side: the longest line sets the time left.
  const perBox = queue.filter((i) => i.status === "queued").reduce<Record<string, number>>((m, i) => ({ ...m, [i.user]: (m[i.user] ?? 0) + 1 }), {});
  const minutesLeft = Math.max(0, ...Object.values(perBox));

  return (
    <Shell role={user.role}>
      <PageTitle
        title="Sending"
        sub="Emails you approve go out from your own Gmail, one a minute. An answer stops that lead's follow-ups, a “no” marks them do not contact, and a bounce stops them too."
      />
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      {!configured && (
        <Card className="mb-4 sm:mb-6">
          <Eyebrow>Not set up yet</Eyebrow>
          <p className="mt-2 text-[14px] text-soft leading-[1.6]">
            Gmail sending needs a Google sign-in app for this site (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Vercel) and the job secret (CRON_SECRET). Until they are set, the button below stays off.
          </p>
        </Card>
      )}

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card>
          <Eyebrow>Your Gmail</Eyebrow>
          {!box ? (
            <>
              <p className="mt-2 text-[14px] text-soft leading-[1.6]">Connect the Gmail you send from. Google asks for two permissions: send email, and read it, so replies and bounces are spotted. Only answers from leads are opened.</p>
              <div className="mt-3">
                {configured
                  ? <ConnectButton>Connect Gmail</ConnectButton>
                  : <button type="button" disabled className={btnCls}>Connect Gmail</button>}
              </div>
            </>
          ) : (
            <>
              <p className="mt-2 text-[14px] text-white break-words">{box.address}{box.name ? <span className="text-soft"> · {box.name}</span> : null}</p>
              <p className="mt-1 text-[12px] text-muted">Connected <LocalTime value={box.connectedAt} /></p>
              {box.broken && (
                <div className="mt-3 rounded-xl border border-[#ff8f8f]/40 px-3 py-2">
                  <p className="text-[14px] text-[#ff8f8f]">{box.broken}</p>
                  <p className="mt-1 text-[12px] text-muted">Your queued emails wait. While the Google app is in testing, the connection lasts 7 days.</p>
                  <div className="mt-2"><ConnectButton>Connect again</ConnectButton></div>
                </div>
              )}

              <div className="mt-4 flex flex-col gap-3">
                {CLIENTS.map((client) => {
                  const current = fromFor(box, client).email;
                  return (
                    <form key={client} action={gmailCommandAction} className="flex flex-col gap-1.5">
                      <input type="hidden" name="client" value={client} />
                      <span className="text-[12px] text-muted">{client} emails go out from</span>
                      <div className="flex gap-2">
                        <select name="email" defaultValue={current} className={`${inputCls} [color-scheme:dark] min-w-0`} aria-label={`${client} emails go out from`}>
                          {box.sendAs.map((s) => <option key={s.email} value={s.email}>{s.email}</option>)}
                        </select>
                        <SubmitButton name="command" value="from" pending="Saving…" className={btnGhostCls}>Save</SubmitButton>
                      </div>
                    </form>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Command command="refresh" pending="Reading…">Refresh addresses</Command>
                <Command command="disconnect" pending="Disconnecting…" confirm="Disconnect this Gmail? Queued emails wait until a Gmail is connected again.">Disconnect</Command>
              </div>
            </>
          )}
          {others.length > 0 && (
            <p className="mt-4 text-[12px] text-muted break-words">
              Also connected: {others.map((b) => `${b.address}${b.broken ? " (needs connecting again)" : ""}`).join(", ")}.
            </p>
          )}
        </Card>

        <Card>
          <Eyebrow>Send as your own domain</Eyebrow>
          <p className="mt-2 text-[14px] text-soft leading-[1.6]">
            prionation.io and epidom.fr only forward mail (Cloudflare). A personal Gmail can still send as you@prionation.io or you@epidom.fr once Gmail knows the address:
          </p>
          <ol className="mt-2 list-decimal pl-5 text-[14px] text-soft leading-[1.6]">
            <li>Gmail on a computer: Settings, See all settings, Accounts and Import, “Send mail as”, Add another email address.</li>
            <li>Your name and the address; keep “Treat as an alias” ticked.</li>
            <li>SMTP server smtp.gmail.com, port 587, TLS. Username: your Gmail address. Password: an app password (Google Account, Security, 2-Step Verification, App passwords).</li>
            <li>Gmail emails a code to the address; Cloudflare forwards it to this Gmail. Enter it.</li>
            <li>Back here, press Refresh addresses and pick it for the client.</li>
          </ol>
          <p className="mt-2 text-[12px] text-muted leading-[1.6]">Replies to the address come back through Cloudflare into this Gmail, where they are spotted like any other.</p>
        </Card>
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-sans font-semibold text-[16px] sm:text-[18px]">Queue</h2>
          <p className="mt-1 text-[12px] text-muted">
            {queued} waiting · {count("sent")} sent · {count("failed")} failed · {count("skipped")} skipped
            {paused ? " · paused" : queued ? ` · about ${minutesLeft} min left` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {paused
            ? <Command command="resume" pending="Resuming…" primary>Resume sending</Command>
            : <Command command="pause" pending="Pausing…">Pause sending</Command>}
          <Command command="run" pending="Working…">Send next now</Command>
          {(count("sent") > 0 || count("skipped") > 0) && <Command command="clear" pending="Clearing…">Clear finished</Command>}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-[14px] text-muted">
          Nothing approved yet. On <Link href="/outreach/leads?draft=Ready" className="text-white underline underline-offset-2">Leads</Link>, tick the leads marked Ready, then press Send with Gmail.
        </p>
      ) : (
        <div className={tableWrapCls}>
          <table className={stackCls}>
            <thead><tr className="border-b border-line">
              <th className={thCls}>Lead</th><th className={thCls}>To</th><th className={thCls}>From</th><th className={thCls}>Message</th><th className={thCls}>Status</th><th className={thCls}>When</th><th className={thCls}></th>
            </tr></thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id} className="border-b border-line last:border-0">
                  <td data-primary className={`${tdCls} text-white`}><Link href={`/outreach/leads/${i.leadId}`} className="hover:underline">{i.leadName}</Link></td>
                  <td data-label="To" className={`${tdCls} break-all`}>{i.to}</td>
                  <td data-label="From" className={`${tdCls} break-all`}>{i.from ?? "–"}</td>
                  <td data-label="Message" className={tdCls}>{i.templateCode || "–"}</td>
                  <td data-label="Status" className={tdCls}>
                    <Badge tone={STATUS_TONE[i.status]}>{i.status}</Badge>
                    {i.note && <p className="mt-1 text-[12px] text-muted break-words">{i.note}</p>}
                  </td>
                  <td data-label="When" className={tdCls}><LocalTime value={i.doneAt ?? i.approvedAt} /></td>
                  <td data-nolabel data-wide className={tdCls}>
                    {(i.status === "queued" || i.status === "failed") && (
                      <Command command="remove" pending="Removing…" extra={{ item: i.id }}>Remove</Command>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 max-w-[75ch] text-[12px] text-muted leading-[1.6]">
        Before each email goes, the lead is checked again: one who replied, was marked do not contact, was archived, or got a message another way since you approved it is skipped. A follow-up whose subject starts with “Re:” goes into the thread of the first email.
      </p>
    </Shell>
  );
}
