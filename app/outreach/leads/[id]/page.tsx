import Link from "next/link";
import { RememberedLink } from "@/components/internal/ViewMemory";
import { notFound } from "next/navigation";
import { requireInternal } from "@/lib/outreach/session";
import { getLead, listTemplates, listTouches } from "@/lib/outreach/notion";
import { fromFor, getMailbox } from "@/lib/outreach/gmail";
import { nextTemplate, readyDraft, sendOptions, sequenceFor } from "@/lib/outreach/logic";
import { AUDIENCE_LABEL, OUTCOMES } from "@/lib/outreach/types";
import { leadCommandAction, replyAction, updateLeadAction } from "../../actions";
import { Shell } from "../../components/Shell";
import { Composer } from "../../components/Composer";
import { LeadFields } from "../../components/LeadFields";
import { Badge, Card, Eyebrow, Field, Notice, Select, btnCls, btnGhostCls, checkCls, inputCls, outcomeTone } from "../../components/ui";
import { SubmitButton } from "../../components/SubmitButton";
import { telHref, whatsappHref } from "@/lib/outreach/contact";

export const dynamic = "force-dynamic";

function Command({ id, command, label, danger, confirm }: { id: string; command: string; label: string; danger?: boolean; confirm?: string }) {
  return (
    <form action={leadCommandAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="command" value={command} />
      <SubmitButton className={`${btnGhostCls} ${danger ? "hover:!border-[#ff8f8f]/50 hover:!text-[#ff8f8f]" : ""}`} pending="One moment…" confirm={confirm}>{label}</SubmitButton>
    </form>
  );
}

export default async function LeadPage({
  params, searchParams,
}: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const { id } = await params;
  const user = await requireInternal("/outreach/leads");
  const sp = await searchParams;
  const lead = await getLead(id);
  if (!lead) notFound();
  const [templates, touches, box] = await Promise.all([listTemplates(), listTouches(lead.id), getMailbox(user.email).catch(() => null)]);
  // "Send now from Gmail" shows once this person's Gmail is connected and working.
  const gmail = box && !box.broken && lead.email ? { from: fromFor(box, lead.client).email } : null;

  // The messages for this lead's audience first, then the rest, so an unusual
  // choice is possible but the expected one is on top.
  const sequence = sequenceFor(templates, lead);
  const others = templates.filter((t) => t.active && !sequence.includes(t));
  const next = nextTemplate(templates, lead);
  const ready = readyDraft(templates, lead);
  // The message on screen: the ready draft's one (it may be a same-day alternative such as the French opener), else the next one.
  const shown = (ready && templates.find((t) => t.code === lead.draftTemplate)) || next;
  const followups = lead.followupIds.split(",").filter(Boolean).length;

  return (
    <Shell role={user.role}>
      <div className="pt-8 pb-6">
        <RememberedLink href="/outreach/leads" className="inline-flex min-h-[44px] items-center text-[14px] text-muted hover:text-white">← Leads</RememberedLink>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-sans font-extrabold text-[20px] sm:text-[26px] tracking-[-0.02em] break-words">{lead.name}</h1>
          {lead.doNotContact ? <Badge tone="bad">Do not contact</Badge> : <Badge tone={outcomeTone(lead.outcome)}>{lead.outcome || "Not contacted"}</Badge>}
          {ready && <Badge tone="good">Ready</Badge>}
          {lead.archived && <Badge tone="warn">Archived</Badge>}
          {lead.replied && <Badge tone="accent">Replied</Badge>}
          {lead.optedIn && <Badge tone="good">Opted in</Badge>}
        </div>
        <p className="mt-2 text-soft text-[14px]">
          {[lead.role, lead.company, lead.client, `${lead.audience} · ${AUDIENCE_LABEL[lead.audience] ?? ""}`, lead.market].filter(Boolean).join(" · ")}
        </p>
      </div>
      <Notice text={sp.msg} />
      <Notice text={sp.error} tone="bad" />

      {!lead.doNotContact && (lead.phone || lead.email || lead.profileUrl) && (
        <div className="mb-6 flex flex-wrap gap-2" aria-label="Reach this lead">
          {telHref(lead.phone) && <a href={telHref(lead.phone)} className={btnGhostCls}>Call</a>}
          {whatsappHref(lead.phone) && <a href={whatsappHref(lead.phone)} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>WhatsApp ↗</a>}
          {lead.email && <a href={`mailto:${lead.email}`} className={btnGhostCls}>Email</a>}
          {lead.profileUrl && <a href={lead.profileUrl} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Profile ↗</a>}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-6">
          <Card>
            <Eyebrow>Next message{shown && !lead.doNotContact ? ` · ${shown.code} ${shown.step}` : ""}</Eyebrow>
            <div className="mt-4">
              {lead.doNotContact ? (
                <p className="text-[14px] text-soft">This lead asked not to be contacted. Nothing can be sent or logged.</p>
              ) : (
                <Composer lead={lead} templates={[...sequence, ...others]} suggested={ready ? lead.draftTemplate : (next?.code ?? "")} options={sendOptions(lead)} ready={ready} gmail={gmail} />
              )}
            </div>
          </Card>

          <Card>
            <Eyebrow>They answered</Eyebrow>
            <form action={replyAction} className="mt-4 flex flex-col gap-3">
              <input type="hidden" name="id" value={lead.id} />
              <textarea name="body" rows={3} required placeholder="Paste or summarise what they wrote" className={inputCls} />
              <div><SubmitButton className={`${btnCls} w-full sm:w-auto`} pending="Recording…">Log reply</SubmitButton></div>
              <p className="text-[12px] text-muted">Logging a reply stops the follow-ups and allows Resend for this lead.</p>
            </form>
          </Card>

          <details className="rounded-2xl border border-line bg-card">
            <summary className="flex min-h-[52px] cursor-pointer items-center px-5 font-sans font-semibold text-[14px]">Edit details</summary>
            <form action={updateLeadAction} className="px-5 pb-5">
              <input type="hidden" name="id" value={lead.id} />
              <LeadFields lead={lead} />
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <Field label="Outcome"><Select name="outcome" options={OUTCOMES} defaultValue={lead.outcome || "Not contacted"} /></Field>
                <Field label="Next follow-up"><input type="date" name="nextFollowUp" defaultValue={lead.nextFollowUp} className={`${inputCls} [color-scheme:dark]`} /></Field>
                <label className="flex min-h-[44px] items-center gap-3 text-[14px] sm:text-[13px] text-soft sm:pt-6">
                  <input type="checkbox" name="optedIn" defaultChecked={lead.optedIn} className={checkCls} /> Opted in to emails
                </label>
              </div>
              <SubmitButton className={`${btnCls} mt-5 w-full sm:w-auto`}>Save</SubmitButton>
            </form>
          </details>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <Eyebrow>Contact</Eyebrow>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
              {[
                ["Profile", lead.profileUrl], ["Email", lead.email], ["Phone", lead.phone], ["Other", lead.otherContact],
                ["Detail", lead.detail], ["Found on", lead.platform], ["Added via", lead.addedVia], ["Owner", lead.owner],
                ["First touch", lead.firstTouch], ["Next follow-up", lead.nextFollowUp], ["Notes", lead.notes],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-soft break-words min-w-0">
                    {/^https?:\/\//.test(v) ? <a href={v} target="_blank" rel="noopener noreferrer" className="text-accent break-all">{v}</a> : v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {lead.pipelineUrl
                ? <a href={lead.pipelineUrl} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>In the Sales Pipeline ↗</a>
                : <Command id={lead.id} command="pipeline" label="Add to Sales Pipeline" />}
              <a href={lead.notionUrl} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Open in Notion ↗</a>
              {followups > 0 && <Command id={lead.id} command="cancel-followups" label={`Cancel ${followups} scheduled email${followups > 1 ? "s" : ""}`} />}
              {lead.doNotContact
                ? <Command id={lead.id} command="undnc" label="Allow contact again" />
                : <Command id={lead.id} command="dnc" label="Do not contact" danger />}
              {lead.archived
                ? <Command id={lead.id} command="restore" label="Restore" />
                : <Command id={lead.id} command="archive" label="Archive" />}
              <Command id={lead.id} command="delete" label="Delete" danger confirm="Delete this lead? It moves to the Notion trash and stays there for 30 days." />
            </div>
          </Card>

          <Card>
            <Eyebrow>History · {touches.length}</Eyebrow>
            {touches.length === 0 ? (
              <p className="mt-4 text-[13px] text-muted">Nothing sent yet.</p>
            ) : (
              <ol className="mt-4 flex flex-col gap-4">
                {touches.map((t) => (
                  <li key={t.id} className="border-l-2 border-line pl-4">
                    <p className="text-[12px] text-muted">
                      {t.date} · {t.direction === "Reply" ? "They replied" : `Sent${t.via ? ` (${t.via})` : ""}`} · {t.channel}
                      {t.templateId ? ` · ${t.templateId}` : ""}{t.by ? ` · ${t.by}` : ""}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-[13px] text-soft leading-[1.55]">{t.body}</p>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </div>
      </div>
    </Shell>
  );
}
