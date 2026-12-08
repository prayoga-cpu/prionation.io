// Shapes of the five Outreach databases as the dashboard and the Claude
// connection use them. The Notion column names live in ./notion.ts only.

export const CLIENTS = ["PRIONATION", "Epidom"] as const;
export const AUDIENCES = ["A", "B", "C", "D", "E", "F", "G"] as const;
export const AUDIENCE_LABEL: Record<string, string> = {
  A: "Single café owner",
  B: "Multi-site F&B owner (2-20 venues)",
  C: "F&B group ops/IT lead (20+)",
  D: "Partner (accountant, roaster, consultant)",
  E: "Collaborator (creator, agency, app)",
  F: "Investor",
  G: "Operations business owner",
};
export const MARKETS = ["Australia", "New Zealand", "UK / Ireland", "France", "Bali", "Jakarta", "Singapore", "Malaysia", "Other"] as const;
export const PLATFORMS = ["LinkedIn", "Google Maps", "Google", "Instagram", "Facebook group", "Directory", "Referral", "Website form", "Other"] as const;
export const CHANNELS = ["LinkedIn", "Email", "Instagram", "WhatsApp", "Facebook", "Other"] as const;
export const OUTCOMES = [
  "Not contacted", "Contacted", "Replied", "Call booked", "Free page", "Trial",
  "Sprint sold", "Partner pilot", "Investor meeting", "Not interested",
] as const;
/** Outcomes that count as a result in the metrics. */
export const WIN_OUTCOMES = ["Call booked", "Free page", "Trial", "Sprint sold", "Partner pilot", "Investor meeting"];
export const POST_STATUSES = ["Draft", "Approved", "Posted", "Dropped"] as const;
export const POST_CHANNELS = ["LinkedIn", "Discord", "Instagram", "Facebook", "Other"] as const;
export const LANGS = ["EN", "FR", "ID"] as const;
export const SENT_VIA = ["Mailbox", "Gmail", "Resend", "Copy", "Claude", "Website"] as const;

/** How a lead got into the list. "Claude · checked scrape" passed the scraping gate (lib/outreach/gate.ts). */
export const ADDED_VIA = ["Dashboard", "Claude · checked scrape", "Claude · manual", "Import", "Website form"] as const;
export const VIA_SCRAPE = "Claude · checked scrape";
export const VIA_CLAUDE_MANUAL = "Claude · manual";
export const isFromClaude = (addedVia: string) => addedVia.startsWith("Claude");

export type Owner = "CEO" | "CRO";
export const ownerOf = (role: string): Owner => (role === "cro" ? "CRO" : "CEO");

export type Lead = {
  id: string;
  name: string;
  role: string;
  company: string;
  client: string;
  audience: string;
  market: string;
  platform: string;
  addedVia: string;
  profileUrl: string;
  email: string;
  phone: string;
  otherContact: string;
  detail: string;
  channel: string;
  lastTemplate: string;
  step: string;
  firstTouch: string; // YYYY-MM-DD or ""
  nextFollowUp: string;
  replied: boolean;
  optedIn: boolean;
  doNotContact: boolean;
  /** Hidden from the lists, today and metrics; kept in Notion and restorable. Deleted leads go to the Notion trash instead. */
  archived: boolean;
  /** When the row was created in Notion (ISO timestamp, from the page itself, so it cannot be edited by hand). */
  addedAt: string;
  outcome: string;
  owner: string;
  notes: string;
  pipelineUrl: string;
  followupIds: string;
  /** A message written for this lead ahead of time, exact and ready to send (an email starts with its "Subject:" line); "" when none. */
  draft: string;
  /** Code of the saved message the draft was written from ("M06"). The draft is offered only while that is the lead's next message. */
  draftTemplate: string;
  notionUrl: string;
};

export type LeadInput = Partial<Omit<Lead, "id" | "notionUrl" | "addedAt">>;

export type Touch = {
  id: string;
  summary: string;
  leadId: string;
  templateId: string;
  channel: string;
  step: string;
  direction: "Sent" | "Reply";
  via: string;
  date: string;
  by: string;
  body: string;
};

export type Template = {
  id: string;
  code: string; // "M01"
  client: string;
  product: string;
  audience: string;
  channel: string;
  step: string;
  day: number;
  lang: string;
  message: string;
  notes: string;
  active: boolean;
  order: number;
  /** Where it sits in the funnel, one of STAGES; "" when nobody set it. */
  stage: string;
};

/** Funnel stages of a saved message (Notion "Stage"), in funnel order. */
export const STAGES = ["Warm-up", "Open", "Pitch", "Proof", "Nudge", "Break-up", "After reply", "Close", "Onboard"] as const;

export type SavedSearch = {
  id: string;
  code: string;
  client: string;
  product: string;
  audience: string;
  market: string;
  platform: string;
  query: string;
  filters: string;
  link: string;
  weeklyTarget: string;
  order: number;
};

export type Post = {
  id: string;
  title: string;
  client: string;
  pageUrl: string;
  channel: string;
  lang: string;
  voice: string;
  draft: string;
  firstComment: string;
  status: string;
  postedUrl: string;
  postedOn: string;
  by: string;
};

export type PostInput = Partial<Omit<Post, "id">>;

/** One line of the Claude activity log: a change a connected Claude made. */
export type Activity = {
  id: string;
  summary: string;
  action: string;
  result: string; // Done | Accepted | Rejected | Error
  by: string;
  leadId: string;
  sourceUrl: string;
  details: string;
  when: string; // ISO timestamp
};
export type ActivityInput = Omit<Activity, "id" | "when">;
