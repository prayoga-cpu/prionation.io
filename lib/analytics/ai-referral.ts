// Visits sent by AI assistants (ChatGPT, Copilot, Perplexity, Gemini, Claude…)
// are otherwise filed as "referral", "organic" or "campaign", so AI traffic
// cannot be counted. This names the assistant from the referrer host or from
// the utm_source some assistants add to the links they cite (ChatGPT adds
// utm_source=chatgpt.com). Pure function: no storage, no identifiers.
//
// Copilot answers shown inside bing.com send "bing.com" as referrer and stay
// "organic": that traffic cannot be told apart from Bing search.

const HOSTS: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|(^|\.)openai\.com$/, "chatgpt"],
  [/(^|\.)copilot\.microsoft\.com$|(^|\.)copilot\.cloud\.microsoft$|(^|\.)edgeservices\.bing\.com$/, "copilot"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, "gemini"],
  [/(^|\.)claude\.ai$/, "claude"],
  [/(^|\.)chat\.mistral\.ai$/, "mistral"],
  [/(^|\.)chat\.deepseek\.com$|(^|\.)deepseek\.com$/, "deepseek"],
  [/(^|\.)grok\.com$/, "grok"],
  [/(^|\.)meta\.ai$/, "meta-ai"],
  [/(^|\.)you\.com$/, "you"],
  [/(^|\.)phind\.com$/, "phind"],
];

const UTM: [RegExp, string][] = [
  [/^(chatgpt(\.com)?|openai)$/, "chatgpt"],
  [/^copilot(\.com|\.microsoft\.com)?$/, "copilot"],
  [/^perplexity(\.ai)?$/, "perplexity"],
  [/^gemini(\.google\.com)?$/, "gemini"],
  [/^claude(\.ai)?$/, "claude"],
];

export function aiSourceFrom(referrer?: string | null, utmSource?: string | null): string | undefined {
  const utm = (utmSource || "").trim().toLowerCase();
  if (utm) {
    for (const [re, name] of UTM) if (re.test(utm)) return name;
  }
  if (!referrer) return undefined;
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return undefined;
  }
  for (const [re, name] of HOSTS) if (re.test(host)) return name;
  return undefined;
}
