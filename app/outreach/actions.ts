"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { revokeGrant } from "@/lib/outreach/oauth";
import { requireInternal } from "@/lib/outreach/session";
import {
  OutreachError, addLead, archiveLeads, cancelLeadFollowups, deleteLeads, logReply, logSend, markDoNotContact, pushToPipeline, sendByResend,
} from "@/lib/outreach/service";
import { createPost, updateLead, updatePost, updateTemplate } from "@/lib/outreach/notion";
import { splitSubject, today } from "@/lib/outreach/logic";
import type { LeadInput, Touch } from "@/lib/outreach/types";

// Every button on the Outreach pages. Each action checks the session itself:
// a server action is a public endpoint, whatever page it is called from.

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function leadFields(f: FormData): LeadInput {
  const text = ["name", "role", "company", "client", "audience", "market", "platform", "profileUrl", "email", "phone", "otherContact", "detail", "channel", "notes"] as const;
  const out: LeadInput = {};
  for (const k of text) if (f.has(k)) out[k] = str(f, k);
  if (out.email) out.email = out.email.toLowerCase();
  return out;
}

/** Runs a change, then returns to `back` with a message the page shows. */
async function run(back: string, work: () => Promise<string | void>): Promise<never> {
  let message = "";
  let failed = false;
  try {
    message = (await work()) ?? "";
  } catch (e) {
    failed = true;
    message = e instanceof OutreachError ? e.message : "Something went wrong. Nothing was changed.";
    if (!(e instanceof OutreachError)) console.error("[outreach] action failed", e);
  }
  revalidatePath("/outreach", "layout");
  const q = message ? `${back.includes("?") ? "&" : "?"}${failed ? "error" : "msg"}=${encodeURIComponent(message)}` : "";
  redirect(`${back}${q}`);
}

export async function addLeadAction(f: FormData) {
  const user = await requireInternal();
  let target: string;
  try {
    const lead = await addLead({ ...leadFields(f), addedVia: "Dashboard" }, user.owner);
    target = `/outreach/leads/${lead.id}?msg=${encodeURIComponent("Lead added.")}`;
  } catch (e) {
    if (!(e instanceof OutreachError)) console.error("[outreach] add lead failed", e);
    const message = e instanceof OutreachError ? e.message : "Something went wrong. The lead was not added.";
    target = `/outreach/leads?error=${encodeURIComponent(message)}`;
  }
  revalidatePath("/outreach", "layout");
  redirect(target);
}

export async function updateLeadAction(f: FormData) {
  await requireInternal();
  const id = str(f, "id");
  await run(`/outreach/leads/${id}`, async () => {
    await updateLead(id, {
      ...leadFields(f),
      outcome: str(f, "outcome"),
      nextFollowUp: str(f, "nextFollowUp"),
      optedIn: f.get("optedIn") === "on",
    });
    return "Saved.";
  });
}

export async function sendAction(f: FormData) {
  const user = await requireInternal();
  const id = str(f, "id");
  const via = str(f, "via") as Touch["via"];
  const body = str(f, "body");
  const templateCode = str(f, "templateCode") || undefined;
  await run(`/outreach/leads/${id}`, async () => {
    if (!body) throw new OutreachError("The message is empty.");
    if (via === "Resend") {
      const { subject, body: text } = splitSubject(body);
      await sendByResend({ leadId: id, subject: str(f, "subject") || subject, body: text, templateCode, by: user.owner });
      return "Sent with Resend and logged.";
    }
    await logSend({ leadId: id, templateCode, body, via: via === "Mailbox" ? "Mailbox" : "Copy", channel: str(f, "channel") || undefined, by: user.owner });
    return "Logged as sent.";
  });
}

export async function replyAction(f: FormData) {
  const user = await requireInternal();
  const id = str(f, "id");
  await run(`/outreach/leads/${id}`, async () => {
    await logReply(id, str(f, "body"), user.owner);
    return "Reply logged. Follow-ups are stopped for this lead.";
  });
}

export async function leadCommandAction(f: FormData) {
  const user = await requireInternal();
  const id = str(f, "id");
  const command = str(f, "command");
  await run(command === "delete" ? "/outreach/leads" : `/outreach/leads/${id}`, async () => {
    if (command === "archive") { await archiveLeads([id], true); return "Lead archived. Find it under Leads → Archived."; }
    if (command === "restore") { await archiveLeads([id], false); return "Lead restored."; }
    if (command === "delete") { await deleteLeads([id]); return "Lead deleted. It stays in the Notion trash for 30 days."; }
    if (command === "dnc") { await markDoNotContact(id); return "Marked do not contact."; }
    if (command === "undnc") { await updateLead(id, { doNotContact: false }); return "Contact allowed again."; }
    if (command === "pipeline") { await pushToPipeline(id, user.owner); return "Added to the Sales Pipeline."; }
    if (command === "cancel-followups") { await cancelLeadFollowups(id); return "Scheduled follow-up emails cancelled."; }
    throw new OutreachError("Unknown command.");
  });
}

/** The select-and-act bar on the Leads table: archive, restore or delete the ticked leads. */
export async function bulkLeadsAction(f: FormData) {
  await requireInternal();
  const ids = [...new Set(f.getAll("id").map(String).filter((v) => v.length >= 10 && v.length <= 60))].slice(0, 100);
  const command = str(f, "command");
  const back = str(f, "view") === "archived" ? "/outreach/leads?show=archived" : "/outreach/leads";
  await run(back, async () => {
    if (ids.length === 0) throw new OutreachError("Tick at least one lead first.");
    const n = (count: number, verb: string) => `${count} lead${count === 1 ? "" : "s"} ${verb}.`;
    if (command === "archive") return n(await archiveLeads(ids, true), "archived");
    if (command === "restore") return n(await archiveLeads(ids, false), "restored");
    if (command === "delete") return `${n(await deleteLeads(ids), "deleted")} They stay in the Notion trash for 30 days.`;
    throw new OutreachError("Unknown command.");
  });
}

export async function saveTemplateAction(f: FormData) {
  await requireInternal();
  await run("/outreach/templates", async () => {
    const saved = await updateTemplate(str(f, "id"), {
      message: String(f.get("message") ?? ""),
      notes: str(f, "notes"),
      active: f.get("active") === "on",
    });
    if (!saved) throw new OutreachError("Message not found.");
    return `${saved.code} saved.`;
  });
}

export async function addPostAction(f: FormData) {
  const user = await requireInternal();
  await run("/outreach/posts", async () => {
    const title = str(f, "title");
    if (!title) throw new OutreachError("A post needs a title.");
    await createPost({
      title, client: str(f, "client"), pageUrl: str(f, "pageUrl"), channel: str(f, "channel"), lang: str(f, "lang"),
      voice: str(f, "voice"), draft: String(f.get("draft") ?? ""), firstComment: str(f, "firstComment"), by: user.owner,
    });
    return "Draft added.";
  });
}

export async function savePostAction(f: FormData) {
  await requireInternal();
  await run("/outreach/posts", async () => {
    const status = str(f, "status");
    const postedUrl = str(f, "postedUrl");
    const saved = await updatePost(str(f, "id"), {
      draft: String(f.get("draft") ?? ""), firstComment: str(f, "firstComment"), status, postedUrl,
      ...(status === "Posted" ? { postedOn: str(f, "postedOn") || today() } : {}),
    });
    if (!saved) throw new OutreachError("Post not found.");
    return "Post saved.";
  });
}

export async function revokeClaudeAction(f: FormData) {
  await requireInternal("/outreach/claude");
  await run("/outreach/claude", async () => {
    await revokeGrant(str(f, "id"));
    return "Connection removed. That Claude can no longer read or write here.";
  });
}
