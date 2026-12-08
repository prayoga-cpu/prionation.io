"use client";

import { useMemo, useState } from "react";
import { CONNECT_NOTE_LIMIT, fillTemplate, isConnectNote, placeholders, splitSubject, type SendOption } from "@/lib/outreach/logic";
import type { Lead, Template } from "@/lib/outreach/types";
import { sendAction } from "../actions";
import { btnCls, btnGhostCls, inputCls } from "./ui";
import { SubmitButton } from "./SubmitButton";

// Writes the next message for a lead: pick a message, the lead's details fill
// the [brackets] they can, you fix the rest, then send it your way and log it.
// Copying and opening the mail app change nothing; only the three buttons at
// the bottom record a send. A draft written ahead of time for this lead
// (`ready`, see readyDraft) opens instead of the filled-in message. With the
// person's Gmail connected (`gmail`), one button sends it from there and logs it.
export function Composer({
  lead, templates, suggested, options, ready = "", gmail = null,
}: { lead: Lead; templates: Template[]; suggested: string; options: SendOption[]; ready?: string; gmail?: { from: string } | null }) {
  const textFor = (c: string) => {
    if (ready && c === lead.draftTemplate) return ready;
    const t = templates.find((x) => x.code === c);
    return t ? fillTemplate(t.message, lead) : "";
  };
  const [code, setCode] = useState(suggested);
  const template = templates.find((t) => t.code === code);
  const [text, setText] = useState(() => textFor(suggested));
  const [copied, setCopied] = useState(false);

  const left = useMemo(() => placeholders(text), [text]);
  const { subject, body } = splitSubject(text);
  const limit = template && isConnectNote(template) ? CONNECT_NOTE_LIMIT : null;
  const tooLong = limit !== null && text.length > limit;
  const opt = (via: SendOption["via"]) => options.find((o) => o.via === via);
  const mailto = `mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const pick = (next: string) => {
    setCode(next);
    setText(textFor(next));
  };

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <form action={sendAction} className="flex flex-col gap-4">
      <input type="hidden" name="id" value={lead.id} />
      <input type="hidden" name="channel" value={lead.channel} />
      <label className="flex flex-col gap-1.5">
        <span className="font-pixel text-[8px] leading-[1.5] tracking-[0.1em] uppercase text-muted">Message</span>
        <select name="templateCode" value={code} onChange={(e) => pick(e.target.value)} className={`${inputCls} [color-scheme:dark]`}>
          <option value="">Free text (no saved message)</option>
          {templates.map((t) => (
            <option key={t.code} value={t.code}>
              {t.code} · {t.step} · {t.channel} · day {t.day} · {t.lang}{t.code === suggested ? "  ← next" : ""}
            </option>
          ))}
        </select>
      </label>
      {ready && code === lead.draftTemplate && <p className="text-[12px] text-soft">Written for this lead and ready to send. Check it, then send it your way.</p>}
      {template?.notes && <p className="text-[12px] text-[#f5c26b]">Note: {template.notes}</p>}

      <textarea name="body" value={text} onChange={(e) => setText(e.target.value)} rows={10} className={`${inputCls} font-sans leading-[1.55]`} aria-label="Message text" />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
        <span className={tooLong ? "text-[#ff8f8f]" : "text-muted"}>
          {text.length} characters{limit !== null ? ` of ${limit} (LinkedIn connection note)` : ""}
        </span>
        {left.length > 0 && <span className="text-[#f5c26b]">Still to fill: {left.join(" ")}</span>}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button type="button" onClick={copy} className={btnGhostCls}>{copied ? "Copied" : "Copy text"}</button>
        {lead.profileUrl && <a href={lead.profileUrl} target="_blank" rel="noopener noreferrer" className={btnGhostCls}>Open profile ↗</a>}
        {opt("Mailbox")?.allowed && <a href={mailto} className={btnGhostCls}>Open in my mail app ↗</a>}
      </div>

      {gmail && (
        <div className="border-t border-line pt-4">
          <SubmitButton
            name="via" value="Gmail" disabled={!text.trim() || left.length > 0 || !subject} className={btnCls} pending="Sending…"
            confirm={`Send this email to ${lead.email} from ${gmail.from} now?`}
          >
            Send now from Gmail
          </SubmitButton>
          <p className="mt-2 text-[12px] text-muted break-words">
            From {gmail.from}. Sent at once and logged; the next follow-up date is set for you.
            {!subject && " Start the text with a “Subject:” line first."}
          </p>
        </div>
      )}

      <div className="border-t border-line pt-4">
        <p className="mb-3 text-[13px] text-soft">After you sent it, record it. The next follow-up date is set for you.</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <SubmitButton name="via" value="Copy" disabled={!opt("Copy")?.allowed || !text.trim()} className={btnCls} pending="Recording…">I sent it by hand</SubmitButton>
          <SubmitButton name="via" value="Mailbox" disabled={!opt("Mailbox")?.allowed || !text.trim()} className={btnGhostCls} pending="Recording…">I sent it from my mailbox</SubmitButton>
          <SubmitButton name="via" value="Resend" disabled={!opt("Resend")?.allowed || !text.trim()} className={btnGhostCls} pending="Sending…">Send now with Resend</SubmitButton>
        </div>
        <ul className="mt-3 text-[12px] text-muted leading-[1.6]">
          {options.filter((o) => !o.allowed).map((o) => (
            <li key={o.via}>{o.via === "Copy" ? "By hand" : o.via}: {o.reason}</li>
          ))}
        </ul>
      </div>
    </form>
  );
}
