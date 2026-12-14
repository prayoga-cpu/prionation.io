import { describe, expect, it } from "vitest";
import { aiSourceFrom } from "@/lib/analytics/ai-referral";
import { classifyChannel } from "@/lib/analytics/attribution";
import { AI_SOURCES } from "@/lib/analytics/counter";

describe("AI assistant referrals", () => {
  it("names the assistant from the referrer", () => {
    expect(aiSourceFrom("https://chatgpt.com/")).toBe("chatgpt");
    expect(aiSourceFrom("https://chat.openai.com/c/123")).toBe("chatgpt");
    expect(aiSourceFrom("https://copilot.microsoft.com/chats/x")).toBe("copilot");
    expect(aiSourceFrom("https://www.perplexity.ai/search/abc")).toBe("perplexity");
    expect(aiSourceFrom("https://gemini.google.com/app")).toBe("gemini");
    expect(aiSourceFrom("https://claude.ai/chat/1")).toBe("claude");
  });

  it("reads the utm_source ChatGPT adds to cited links", () => {
    expect(aiSourceFrom("", "chatgpt.com")).toBe("chatgpt");
    expect(aiSourceFrom(undefined, "Perplexity")).toBe("perplexity");
  });

  it("leaves search engines, social sites and junk alone", () => {
    expect(aiSourceFrom("https://www.bing.com/search?q=x")).toBeUndefined();
    expect(aiSourceFrom("https://www.google.com/")).toBeUndefined();
    expect(aiSourceFrom("https://www.linkedin.com/")).toBeUndefined();
    expect(aiSourceFrom("https://notchatgpt.com/")).toBeUndefined();
    expect(aiSourceFrom("not a url")).toBeUndefined();
    expect(aiSourceFrom("", "newsletter")).toBeUndefined();
  });

  it("files AI visits under their own lead channel", () => {
    expect(classifyChannel({ utmSource: "chatgpt.com" })).toBe("ai");
    expect(classifyChannel({ referrer: "https://copilot.microsoft.com/" })).toBe("ai");
    expect(classifyChannel({ referrer: "https://www.bing.com/" })).toBe("organic");
  });

  it("every assistant the detector names can be counted", () => {
    const names = [
      "https://chatgpt.com", "https://copilot.microsoft.com", "https://perplexity.ai", "https://gemini.google.com",
      "https://claude.ai", "https://chat.mistral.ai", "https://chat.deepseek.com", "https://grok.com",
      "https://meta.ai", "https://you.com", "https://phind.com",
    ].map((u) => aiSourceFrom(u));
    for (const n of names) expect(AI_SOURCES as readonly (string | undefined)[]).toContain(n);
  });
});
