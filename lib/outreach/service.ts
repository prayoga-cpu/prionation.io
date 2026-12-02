import "server-only";
import { notion } from "@/lib/notion/client";
import { DB } from "@/lib/notion/databases";
import { resend, FROM, REPLY_TO } from "@/lib/notify/resend";
import { cancelFollowups } from "@/lib/notify/followup";
import { afterSend, sendOptions, today } from "./logic";
import {
  createLead, createTouch, findLeadByEmail, getLead, listTemplates, trashLead, updateLead,
} from "./notion";
import type { Candidate } from "./gate";
import { VIA_SCRAPE, type Lead, type LeadInput, type Owner, type Touch } from "./types";

// What the dashboard's buttons and the Claude tools both do. Every rule that
// protects a lead (do not contact, no cold email through Resend, no duplicate
// by email) lives here, so neither door can skip it.

export class OutreachError extends Error {}

export async function addLead(input: LeadInput, by: Owner): Promise<Lead> {
  const name = (input.name ?? "").trim();
  if (!name) throw new OutreachError("A lead needs a name.");
  const email = (input.email ?? "").trim().toLowerCase();
  if (email) {
    const existing = await findLeadByEmail(email);
    if (existing) throw new OutreachError(`${existing.name} already has this email address.`);
  }
  return createLead({ ...input, name, email, owner: input.owner || by });
}

/**
 * Adds a lead that passed the scraping gate (lib/outreach/gate.ts). Never call
 * this with a candidate the gate has not accepted: the gate is what checked the
 * facts against the source page. The provenance goes into the lead's notes.
 */
export async function addCheckedLead(c: Candidate, source: string, by: Owner): Promise<Lead> {
  const email = (c.email ?? "").trim().toLowerCase();
  return createLead({
    name: c.name.trim(), company: c.company.trim(), role: c.role?.trim(), client: c.client, audience: c.audience, market: c.market,
    platform: c.platform ?? "Google", email, phone: c.phone?.trim(), profileUrl: c.profileUrl, otherContact: c.otherContact,
    channel: c.channel ?? (email ? "Email" : "Other"),
    detail: c.evidence.trim().slice(0, 600),
    notes: `Found by Claude on ${today()}, checked against its source page.\nSource: ${source}\nEvidence: "${c.evidence.trim()}"`.slice(0, 1800),
    addedVia: VIA_SCRAPE, owner: by,
  });
}

/** Records a message that was sent, and moves the lead to its next step. */
export async function logSend(args: {
  leadId: string;
  templateCode?: string;
  body: string;
  via: Touch["via"];
  channel?: string;
  by: Owner;
  date?: string;
}): Promise<Lead> {
  const lead = await getLead(args.leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  if (lead.doNotContact) throw new OutreachError(`${lead.name} is marked do not contact.`);
  const templates = await listTemplates();
  const template = args.templateCode ? templates.find((t) => t.code === args.templateCode) : undefined;
  const date = args.date || today();
  const channel = args.channel || lead.channel || "Other";
  await createTouch({
    summary: `${template?.step ?? "Message"} to ${lead.name}`,
    leadId: lead.id,
    templateId: template?.code ?? "",
    channel,
    step: template?.step ?? "",
    direction: "Sent",
    via: args.via,
    date,
    by: args.by,
    body: args.body,
  });
  return updateLead(lead.id, { ...afterSend(lead, template, templates, date), channel });
}

/** Records that the lead answered. Follow-ups stop: a person takes over. */
export async function logReply(leadId: string, body: string, by: Owner | "System", channel?: string): Promise<Lead> {
  const lead = await getLead(leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  await createTouch({
    summary: `Reply from ${lead.name}`,
    leadId: lead.id,
    templateId: "",
    channel: channel || lead.channel || "Other",
    step: "",
    direction: "Reply",
    via: "",
    date: today(),
    by,
    body,
  });
  // A person takes over from here: the emails still scheduled for them stop.
  if (lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
  return updateLead(lead.id, {
    replied: true,
    nextFollowUp: "",
    followupIds: "",
    outcome: lead.outcome === "Contacted" || lead.outcome === "Not contacted" || !lead.outcome ? "Replied" : lead.outcome,
  });
}

/** Sends one email through Resend. Refused unless the lead wrote first or opted in. */
export async function sendByResend(args: { leadId: string; subject: string; body: string; templateCode?: string; by: Owner }): Promise<Lead> {
  const lead = await getLead(args.leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  const option = sendOptions(lead).find((o) => o.via === "Resend");
  if (!option?.allowed) throw new OutreachError(option?.reason ?? "Resend is not allowed for this lead.");
  const subject = args.subject.trim();
  const body = args.body.trim();
  if (!subject || !body) throw new OutreachError("The email needs a subject and a message.");
  const { error } = await resend.emails.send({
    from: FROM,
    to: lead.email,
    // With inbound email set up, the answer also reaches the webhook, which
    // records it on the lead. The team inbox gets it either way.
    replyTo: inboundAddress() ? [REPLY_TO, inboundAddress()] : REPLY_TO,
    subject,
    text: body,
    headers: { "List-Unsubscribe": `<mailto:${REPLY_TO}?subject=Unsubscribe>` },
  });
  if (error) throw new OutreachError(`Resend refused the email: ${error.message}`);
  return logSend({ leadId: lead.id, templateCode: args.templateCode, body: `Subject: ${subject}\n\n${body}`, via: "Resend", channel: "Email", by: args.by });
}

/** Archives or restores leads. Archiving also cancels their scheduled emails and clears the next follow-up. Returns how many changed. */
export async function archiveLeads(ids: readonly string[], archived: boolean): Promise<number> {
  let done = 0;
  for (const id of ids) {
    const lead = await getLead(id);
    if (!lead || lead.archived === archived) continue;
    if (archived && lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
    await updateLead(id, archived ? { archived: true, nextFollowUp: "", followupIds: "" } : { archived: false });
    done++;
  }
  return done;
}

/** Deletes leads by moving them to the Notion trash (30 days to restore there). Scheduled emails are cancelled first. */
export async function deleteLeads(ids: readonly string[]): Promise<number> {
  let done = 0;
  for (const id of ids) {
    const lead = await getLead(id);
    if (!lead) continue;
    if (lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
    if (await trashLead(id)) done++;
  }
  return done;
}

/** Stops everything for a lead: no more messages, scheduled emails cancelled. */
export async function markDoNotContact(leadId: string): Promise<Lead> {
  const lead = await getLead(leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  if (lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
  return updateLead(lead.id, { doNotContact: true, nextFollowUp: "", followupIds: "" });
}

export async function cancelLeadFollowups(leadId: string): Promise<Lead> {
  const lead = await getLead(leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  if (lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
  return updateLead(lead.id, { followupIds: "" });
}

const GEOGRAPHY: Record<string, "EU" | "ID" | "Other"> = {
  France: "EU", "UK / Ireland": "EU", Bali: "ID", Jakarta: "ID",
};

/** Copies a qualified lead into the Sales Pipeline database and links it. */
export async function pushToPipeline(leadId: string, by: Owner): Promise<Lead> {
  const lead = await getLead(leadId);
  if (!lead) throw new OutreachError("Lead not found.");
  if (lead.pipelineUrl) return lead;
  const contact = [lead.name, lead.role, lead.email, lead.phone, lead.profileUrl].filter(Boolean).join(" · ");
  const page = await notion.pages.create({
    parent: { database_id: DB.SALES_PIPELINE },
    properties: {
      Company: { title: [{ text: { content: (lead.company || lead.name).slice(0, 200) } }] },
      Contact: { rich_text: [{ text: { content: contact.slice(0, 1900) } }] },
      Geography: { select: { name: GEOGRAPHY[lead.market] ?? "Other" } },
      Stage: { select: { name: "Prospect" } },
      Source: { select: { name: by === "CRO" ? "CRO Network" : "Founder Outreach" } },
      Notes: {
        rich_text: [{ text: { content: `From Outreach (${lead.client}, audience ${lead.audience}, ${lead.outcome}). ${lead.notes}`.slice(0, 1900) } }],
      },
    },
  });
  return updateLead(lead.id, { pipelineUrl: `https://www.notion.so/${page.id.replace(/-/g, "")}` });
}

/**
 * A Blueprint Sprint request from the website becomes a lead here, so inbound
 * and outbound sit in one list. Never throws: the form must not fail on it.
 */
export async function recordWebsiteEnquiry(args: {
  name: string; company: string; email: string; phone: string; notes: string; followupIds: string[];
}): Promise<void> {
  try {
    const email = args.email.trim().toLowerCase();
    const existing = email ? await findLeadByEmail(email) : null;
    // They wrote to us first, which is what allows Resend for them. "Opted
    // in" stays for people who agreed to more than an answer.
    const fields: LeadInput = { replied: true, nextFollowUp: "", followupIds: args.followupIds.join(","), outcome: "Replied" };
    const keepOutcome = existing && existing.outcome && !["Not contacted", "Contacted", "Not interested"].includes(existing.outcome);
    const lead = existing
      ? await updateLead(existing.id, keepOutcome ? { ...fields, outcome: existing.outcome } : fields)
      : await createLead({
          ...fields, name: args.name, company: args.company, email, phone: args.phone,
          client: "PRIONATION", audience: "G", platform: "Website form", addedVia: "Website form",
          channel: email ? "Email" : "WhatsApp", notes: args.notes, firstTouch: today(),
        });
    await createTouch({
      summary: `Website enquiry from ${lead.name}`, leadId: lead.id, templateId: "", channel: lead.channel || "Email",
      step: "Blueprint Sprint form", direction: "Reply", via: "Website", date: today(), by: "System", body: args.notes,
    });
  } catch (e) {
    console.error("[outreach] could not record the website enquiry", e);
  }
}

/** The address replies are also sent to when Resend inbound is set up (optional). */
export function inboundAddress(): string {
  return (process.env.RESEND_INBOUND_ADDRESS ?? "").trim();
}

/**
 * What Resend reports about an email, applied to the lead with that address.
 * Returns what was done, for the log. A sender we do not know is left alone.
 */
export async function recordEmailEvent(
  event: { type: "received"; from: string; subject: string; text: string } | { type: "complained" | "bounced"; to: string; detail?: string },
): Promise<string> {
  const address = (event.type === "received" ? event.from : event.to).match(/[^\s<>"]+@[^\s<>"]+/)?.[0]?.toLowerCase() ?? "";
  const lead = address ? await findLeadByEmail(address) : null;
  if (!lead) return "no lead with this address";
  if (event.type === "received") {
    await logReply(lead.id, `Subject: ${event.subject}\n\n${event.text}`.slice(0, 6000), "System", "Email");
    return "reply recorded";
  }
  if (event.type === "complained") {
    await markDoNotContact(lead.id);
    await updateLead(lead.id, { notes: `${lead.notes}\n${today()}: marked our email as spam. Do not contact.`.trim() });
    return "marked do not contact";
  }
  if (lead.followupIds) await cancelFollowups(lead.followupIds.split(",").filter(Boolean));
  await updateLead(lead.id, { followupIds: "", notes: `${lead.notes}\n${today()}: email bounced${event.detail ? ` (${event.detail})` : ""}. Check the address.`.trim() });
  return "bounce noted";
}
