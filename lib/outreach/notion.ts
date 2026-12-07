import "server-only";
import type { PageObjectResponse } from "@notionhq/client";
import { notion } from "@/lib/notion/client";
import { inView } from "./logic";
import type { LeadView } from "./logic";
import type { Activity, ActivityInput, Lead, LeadInput, Post, PostInput, SavedSearch, Template, Touch } from "./types";

// The five Outreach databases in Notion (PRIONATION HQ → 01 — Sales →
// Outreach), read and written through the website's Notion integration. This
// is the only file that knows the column names: rename a column in Notion and
// here together.
//
// The ids are not secrets (they do nothing without the integration token), so
// they are in the code with an environment override for a staging copy.
const DS = {
  leads: process.env.OUTREACH_DS_LEADS ?? "42a8e359-36bf-8190-98fe-000b23ce27b7",
  touches: process.env.OUTREACH_DS_TOUCHES ?? "42a8e359-36bf-81ef-bfb2-000b2ecd891f",
  templates: process.env.OUTREACH_DS_TEMPLATES ?? "42a8e359-36bf-81a8-9eba-000b9c7e24d1",
  searches: process.env.OUTREACH_DS_SEARCHES ?? "42a8e359-36bf-8144-9b60-000ba5ad42f8",
  posts: process.env.OUTREACH_DS_POSTS ?? "42a8e359-36bf-815f-99d7-000be8e389fe",
  activity: process.env.OUTREACH_DS_ACTIVITY ?? "42a8e359-36bf-819d-b95d-000b79e7f050",
};

// ─── reading and writing Notion properties ─────────────────────────────────

type Props = PageObjectResponse["properties"];
type Filter = Record<string, unknown>;

const plain = (items: { plain_text: string }[] | undefined) => (items ?? []).map((t) => t.plain_text).join("");

const read = {
  title: (p: Props, k: string) => { const v = p[k]; return v?.type === "title" ? plain(v.title) : ""; },
  text: (p: Props, k: string) => { const v = p[k]; return v?.type === "rich_text" ? plain(v.rich_text) : ""; },
  select: (p: Props, k: string) => { const v = p[k]; return v?.type === "select" ? (v.select?.name ?? "") : ""; },
  url: (p: Props, k: string) => { const v = p[k]; return v?.type === "url" ? (v.url ?? "") : ""; },
  email: (p: Props, k: string) => { const v = p[k]; return v?.type === "email" ? (v.email ?? "") : ""; },
  phone: (p: Props, k: string) => { const v = p[k]; return v?.type === "phone_number" ? (v.phone_number ?? "") : ""; },
  date: (p: Props, k: string) => { const v = p[k]; return v?.type === "date" ? (v.date?.start ?? "").slice(0, 10) : ""; },
  check: (p: Props, k: string) => { const v = p[k]; return v?.type === "checkbox" ? v.checkbox : false; },
  number: (p: Props, k: string) => { const v = p[k]; return v?.type === "number" ? (v.number ?? 0) : 0; },
  relation: (p: Props, k: string) => { const v = p[k]; return v?.type === "relation" ? (v.relation[0]?.id ?? "") : ""; },
};

/** Notion caps one text segment at 2,000 characters; long text is split. */
const chunks = (s: string) => {
  const out: { text: { content: string } }[] = [];
  for (let i = 0; i < s.length; i += 1900) out.push({ text: { content: s.slice(i, i + 1900) } });
  return out;
};

const write = {
  title: (s: string) => ({ title: chunks(s.slice(0, 1900)) }),
  text: (s: string) => ({ rich_text: chunks(s) }),
  select: (s: string) => ({ select: s ? { name: s } : null }),
  url: (s: string) => ({ url: s || null }),
  email: (s: string) => ({ email: s || null }),
  phone: (s: string) => ({ phone_number: s || null }),
  date: (s: string) => ({ date: s ? { start: s } : null }),
  check: (b: boolean) => ({ checkbox: b }),
  number: (n: number) => ({ number: n }),
};

async function queryAll(dataSourceId: string, filter?: Filter): Promise<PageObjectResponse[]> {
  const pages: PageObjectResponse[] = [];
  let cursor: string | undefined;
  do {
    const res = await notion.dataSources.query({
      data_source_id: dataSourceId,
      page_size: 100,
      start_cursor: cursor,
       
      ...(filter ? { filter: filter as any } : {}),
    });
    for (const page of res.results) if ("properties" in page) pages.push(page as PageObjectResponse);
    cursor = res.has_more ? (res.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return pages;
}

 
type NotionProps = Record<string, any>;

async function create(dataSourceId: string, properties: NotionProps): Promise<PageObjectResponse> {
  return (await notion.pages.create({ parent: { data_source_id: dataSourceId }, properties })) as PageObjectResponse;
}

async function update(pageId: string, properties: NotionProps): Promise<PageObjectResponse> {
  return (await notion.pages.update({ page_id: pageId, properties })) as PageObjectResponse;
}

async function getPage(pageId: string, dataSourceId: string): Promise<PageObjectResponse | null> {
  try {
    const page = (await notion.pages.retrieve({ page_id: pageId })) as PageObjectResponse;
    // Never hand out a page from another database (finance, intake…) through
    // an id typed into a URL or passed by a connected Claude.
    const parent = page.parent as { type: string; data_source_id?: string };
    if (!("properties" in page) || parent.data_source_id !== dataSourceId || page.in_trash) return null;
    return page;
  } catch {
    return null;
  }
}

// ─── leads ─────────────────────────────────────────────────────────────────

const LEAD_COLUMNS: { [K in keyof LeadInput]-?: [string, keyof typeof write] } = {
  name: ["Name", "title"],
  role: ["Role", "text"],
  company: ["Company", "text"],
  client: ["Client", "select"],
  audience: ["Audience", "select"],
  market: ["Market", "select"],
  platform: ["Platform found", "select"],
  addedVia: ["Added via", "select"],
  profileUrl: ["Profile link", "url"],
  email: ["Email", "email"],
  phone: ["Phone", "phone"],
  otherContact: ["Other contact", "text"],
  detail: ["Personal detail", "text"],
  channel: ["Channel", "select"],
  lastTemplate: ["Last template", "text"],
  step: ["Step", "text"],
  firstTouch: ["First touch", "date"],
  nextFollowUp: ["Next follow-up", "date"],
  replied: ["Replied", "check"],
  optedIn: ["Opted in", "check"],
  doNotContact: ["Do not contact", "check"],
  archived: ["Archived", "check"],
  outcome: ["Outcome", "select"],
  owner: ["Owner", "select"],
  notes: ["Notes", "text"],
  pipelineUrl: ["Pipeline link", "url"],
  followupIds: ["Follow-up IDs", "text"],
  draft: ["Draft", "text"],
  draftTemplate: ["Draft template", "text"],
};

function toLead(page: PageObjectResponse): Lead {
  const p = page.properties;
  return {
    id: page.id,
    name: read.title(p, "Name"),
    role: read.text(p, "Role"),
    company: read.text(p, "Company"),
    client: read.select(p, "Client"),
    audience: read.select(p, "Audience"),
    market: read.select(p, "Market"),
    platform: read.select(p, "Platform found"),
    addedVia: read.select(p, "Added via"),
    profileUrl: read.url(p, "Profile link"),
    email: read.email(p, "Email"),
    phone: read.phone(p, "Phone"),
    otherContact: read.text(p, "Other contact"),
    detail: read.text(p, "Personal detail"),
    channel: read.select(p, "Channel"),
    lastTemplate: read.text(p, "Last template"),
    step: read.text(p, "Step"),
    firstTouch: read.date(p, "First touch"),
    nextFollowUp: read.date(p, "Next follow-up"),
    replied: read.check(p, "Replied"),
    optedIn: read.check(p, "Opted in"),
    doNotContact: read.check(p, "Do not contact"),
    archived: read.check(p, "Archived"),
    addedAt: page.created_time,
    outcome: read.select(p, "Outcome"),
    owner: read.select(p, "Owner"),
    notes: read.text(p, "Notes"),
    pipelineUrl: read.url(p, "Pipeline link"),
    followupIds: read.text(p, "Follow-up IDs"),
    draft: read.text(p, "Draft"),
    draftTemplate: read.text(p, "Draft template"),
    notionUrl: page.url,
  };
}

function leadProps(input: LeadInput): NotionProps {
  const out: NotionProps = {};
  for (const [key, value] of Object.entries(input)) {
    const column = LEAD_COLUMNS[key as keyof LeadInput];
    if (!column || value === undefined) continue;
    const [name, kind] = column;
     
    out[name] = (write[kind] as (v: any) => unknown)(value);
  }
  return out;
}

/** Active leads by default; pass "archived" or "all" where archived ones matter (the Leads page, duplicate checks). */
export async function listLeads(view: LeadView = "active"): Promise<Lead[]> {
  return inView((await queryAll(DS.leads)).map(toLead), view);
}

/** Moves a lead to the Notion trash (restorable there for 30 days). The dashboard and Claude no longer see it. */
export async function trashLead(id: string): Promise<boolean> {
  if (!(await getPage(id, DS.leads))) return false;
  await notion.pages.update({ page_id: id, in_trash: true });
  return true;
}

export async function getLead(id: string): Promise<Lead | null> {
  const page = await getPage(id, DS.leads);
  return page ? toLead(page) : null;
}

export async function createLead(input: LeadInput): Promise<Lead> {
  return toLead(await create(DS.leads, leadProps({ outcome: "Not contacted", ...input })));
}

export async function updateLead(id: string, input: LeadInput): Promise<Lead> {
  return toLead(await update(id, leadProps(input)));
}

export async function findLeadByEmail(email: string): Promise<Lead | null> {
  const pages = await queryAll(DS.leads, { property: "Email", email: { equals: email.trim().toLowerCase() } });
  return pages[0] ? toLead(pages[0]) : null;
}

// ─── touches ───────────────────────────────────────────────────────────────

function toTouch(page: PageObjectResponse): Touch {
  const p = page.properties;
  return {
    id: page.id,
    summary: read.title(p, "Summary"),
    leadId: read.relation(p, "Lead"),
    templateId: read.text(p, "Template ID"),
    channel: read.select(p, "Channel"),
    step: read.text(p, "Step"),
    direction: read.select(p, "Direction") === "Reply" ? "Reply" : "Sent",
    via: read.select(p, "Sent via"),
    date: read.date(p, "Date"),
    by: read.select(p, "By"),
    body: read.text(p, "Body"),
  };
}

export async function listTouches(leadId?: string): Promise<Touch[]> {
  const pages = await queryAll(DS.touches, leadId ? { property: "Lead", relation: { contains: leadId } } : undefined);
  return pages.map(toTouch).sort((a, b) => b.date.localeCompare(a.date));
}

export async function createTouch(t: Omit<Touch, "id">): Promise<Touch> {
  return toTouch(
    await create(DS.touches, {
      Summary: write.title(t.summary),
      Lead: { relation: [{ id: t.leadId }] },
      "Template ID": write.text(t.templateId),
      Channel: write.select(t.channel),
      Step: write.text(t.step),
      Direction: write.select(t.direction),
      "Sent via": write.select(t.via),
      Date: write.date(t.date),
      By: write.select(t.by),
      Body: write.text(t.body.slice(0, 10_000)),
    }),
  );
}

// ─── templates ─────────────────────────────────────────────────────────────

function toTemplate(page: PageObjectResponse): Template {
  const p = page.properties;
  return {
    id: page.id,
    code: read.title(p, "ID"),
    client: read.select(p, "Client"),
    product: read.select(p, "Product"),
    audience: read.select(p, "Audience"),
    channel: read.select(p, "Channel"),
    step: read.text(p, "Step"),
    day: read.number(p, "Send on day"),
    lang: read.select(p, "Lang"),
    message: read.text(p, "Message"),
    notes: read.text(p, "Notes"),
    active: read.check(p, "Active"),
    order: read.number(p, "Order"),
    stage: read.select(p, "Stage"),
  };
}

export async function listTemplates(): Promise<Template[]> {
  return (await queryAll(DS.templates)).map(toTemplate).sort((a, b) => a.order - b.order);
}

export async function updateTemplate(
  id: string,
  input: Partial<Pick<Template, "message" | "notes" | "step" | "day" | "active">>,
): Promise<Template | null> {
  if (!(await getPage(id, DS.templates))) return null;
  const props: NotionProps = {};
  if (input.message !== undefined) props.Message = write.text(input.message);
  if (input.notes !== undefined) props.Notes = write.text(input.notes);
  if (input.step !== undefined) props.Step = write.text(input.step);
  if (input.day !== undefined) props["Send on day"] = write.number(input.day);
  if (input.active !== undefined) props.Active = write.check(input.active);
  return toTemplate(await update(id, props));
}

// ─── searches ──────────────────────────────────────────────────────────────

export async function listSearches(): Promise<SavedSearch[]> {
  return (await queryAll(DS.searches))
    .map((page) => {
      const p = page.properties;
      return {
        id: page.id,
        code: read.title(p, "ID"),
        client: read.select(p, "Client"),
        product: read.select(p, "Product"),
        audience: read.select(p, "Audience"),
        market: read.text(p, "Market"),
        platform: read.text(p, "Platform"),
        query: read.text(p, "Query"),
        filters: read.text(p, "Filters"),
        link: read.url(p, "Link"),
        weeklyTarget: read.text(p, "Weekly target"),
        order: read.number(p, "Order"),
      };
    })
    .sort((a, b) => a.order - b.order);
}

// ─── posts ─────────────────────────────────────────────────────────────────

function toPost(page: PageObjectResponse): Post {
  const p = page.properties;
  return {
    id: page.id,
    title: read.title(p, "Title"),
    client: read.select(p, "Client"),
    pageUrl: read.url(p, "Page URL"),
    channel: read.select(p, "Channel"),
    lang: read.select(p, "Lang"),
    voice: read.select(p, "Voice"),
    draft: read.text(p, "Draft"),
    firstComment: read.text(p, "First comment"),
    status: read.select(p, "Status"),
    postedUrl: read.url(p, "Posted URL"),
    postedOn: read.date(p, "Posted on"),
    by: read.select(p, "By"),
  };
}

function postProps(input: PostInput): NotionProps {
  const out: NotionProps = {};
  if (input.title !== undefined) out.Title = write.title(input.title);
  if (input.client !== undefined) out.Client = write.select(input.client);
  if (input.pageUrl !== undefined) out["Page URL"] = write.url(input.pageUrl);
  if (input.channel !== undefined) out.Channel = write.select(input.channel);
  if (input.lang !== undefined) out.Lang = write.select(input.lang);
  if (input.voice !== undefined) out.Voice = write.select(input.voice);
  if (input.draft !== undefined) out.Draft = write.text(input.draft);
  if (input.firstComment !== undefined) out["First comment"] = write.text(input.firstComment);
  if (input.status !== undefined) out.Status = write.select(input.status);
  if (input.postedUrl !== undefined) out["Posted URL"] = write.url(input.postedUrl);
  if (input.postedOn !== undefined) out["Posted on"] = write.date(input.postedOn);
  if (input.by !== undefined) out.By = write.select(input.by);
  return out;
}

export async function listPosts(): Promise<Post[]> {
  return (await queryAll(DS.posts)).map(toPost);
}

export async function getPost(id: string): Promise<Post | null> {
  const page = await getPage(id, DS.posts);
  return page ? toPost(page) : null;
}

export async function createPost(input: PostInput): Promise<Post> {
  return toPost(await create(DS.posts, postProps({ status: "Draft", ...input })));
}

export async function updatePost(id: string, input: PostInput): Promise<Post | null> {
  if (!(await getPage(id, DS.posts))) return null;
  return toPost(await update(id, postProps(input)));
}

// ─── Claude activity ───────────────────────────────────────────────────────

function toActivity(page: PageObjectResponse): Activity {
  const p = page.properties;
  const created = p.When?.type === "created_time" ? p.When.created_time : page.created_time;
  return {
    id: page.id,
    summary: read.title(p, "Summary"),
    action: read.select(p, "Action"),
    result: read.select(p, "Result"),
    by: read.select(p, "By"),
    leadId: read.text(p, "Lead ID"),
    sourceUrl: read.url(p, "Source URL"),
    details: read.text(p, "Details"),
    when: created,
  };
}

export async function createActivity(a: ActivityInput): Promise<void> {
  await create(DS.activity, {
    Summary: write.title(a.summary),
    Action: write.select(a.action),
    Result: write.select(a.result),
    By: write.select(a.by),
    "Lead ID": write.text(a.leadId),
    "Source URL": write.url(a.sourceUrl),
    Details: write.text(a.details.slice(0, 6000)),
  });
}

/** Newest first, at most `limit` (default 100, max 100). `since` is an ISO timestamp. */
export async function listActivity(opts: { since?: string; action?: string; result?: string; limit?: number } = {}): Promise<Activity[]> {
  const and: Filter[] = [];
  if (opts.since) and.push({ timestamp: "created_time", created_time: { on_or_after: opts.since } });
  if (opts.action) and.push({ property: "Action", select: { equals: opts.action } });
  if (opts.result) and.push({ property: "Result", select: { equals: opts.result } });
  const res = await notion.dataSources.query({
    data_source_id: DS.activity,
    page_size: Math.min(opts.limit ?? 100, 100),
    sorts: [{ timestamp: "created_time", direction: "descending" }],
    ...(and.length ? { filter: { and } as any } : {}),
  });
  return res.results.filter((p): p is PageObjectResponse => "properties" in p).map(toActivity);
}
