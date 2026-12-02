// Reference numbers the metrics page compares our own rates with. Copied from
// the outreach workbook (sheet "Benchmarks", built 1 Dec 2026). Each keeps its
// quality label: "Sourced" has a published study behind it, "Estimated" and
// "Illustrative" do not. They are other companies' averages, not targets.

export type Benchmark = { channel: string; metric: string; value: number; type: string; source: string; url: string };

export const BENCHMARKS: Benchmark[] = [
  { channel: "LinkedIn", metric: "Connection acceptance, Food & Beverage", value: 0.275, type: "Sourced", source: "Expandi, 13.2M requests, May 2025-Apr 2026 (63 F&B accounts)", url: "https://expandi.io/industry-benchmarks/industry-benchmarks/" },
  { channel: "LinkedIn", metric: "Message reply, Food & Beverage", value: 0.139, type: "Sourced", source: "Expandi, same study", url: "https://expandi.io/industry-benchmarks/industry-benchmarks/" },
  { channel: "LinkedIn", metric: "Message reply, VC & PE (investors)", value: 0.11, type: "Sourced", source: "Expandi, 107 accounts", url: "https://expandi.io/industry-benchmarks/industry-benchmarks/" },
  { channel: "LinkedIn", metric: "Reply, founders & owners", value: 0.064, type: "Sourced", source: "Belkins, 2025 data", url: "https://belkins.io/blog/linkedin-outreach-study" },
  { channel: "LinkedIn", metric: "Reply with a connect note (5.3% without)", value: 0.082, type: "Sourced", source: "Belkins", url: "https://belkins.io/blog/linkedin-outreach-study" },
  { channel: "LinkedIn", metric: "Reply from existing connections", value: 0.122, type: "Sourced", source: "Belkins", url: "https://belkins.io/blog/linkedin-outreach-study" },
  { channel: "LinkedIn", metric: "Connections that book a meeting", value: 0.013, type: "Sourced", source: "Belkins", url: "https://belkins.io/blog/linkedin-outreach-study" },
  { channel: "Email", metric: "Cold email reply, Food & Beverage", value: 0.0347, type: "Sourced", source: "Belkins, 7.5M emails, 2025", url: "https://belkins.io/blog/cold-email-response-rates" },
  { channel: "Email", metric: "Cold email reply, all industries", value: 0.0045, type: "Sourced", source: "Belkins, 7.5M emails, 2025", url: "https://belkins.io/blog/cold-email-response-rates" },
  { channel: "Instagram", metric: "DM reply", value: 0.1, type: "Estimated", source: "Workbook estimate, 5-15%", url: "" },
  { channel: "WhatsApp", metric: "Reply, only after opt-in", value: 0.5, type: "Estimated", source: "Workbook estimate", url: "" },
];

/** The one number shown next to a channel's own reply rate. */
export const CHANNEL_BENCHMARK: Record<string, Benchmark | undefined> = {
  LinkedIn: BENCHMARKS[1],
  Email: BENCHMARKS[7],
  Instagram: BENCHMARKS[9],
  WhatsApp: BENCHMARKS[10],
};

/** Weekly volumes from the workbook's "Start Here" sheet. */
export const WEEKLY_TARGETS: { channel: string; target: string; max: number }[] = [
  { channel: "LinkedIn", target: "60-100 connect requests + 20 messages", max: 100 },
  { channel: "Email", target: "30", max: 30 },
  { channel: "Instagram", target: "20 DMs", max: 20 },
  { channel: "WhatsApp", target: "only after a reply or opt-in", max: 0 },
  { channel: "Facebook", target: "2-3 helpful answers", max: 3 },
];
