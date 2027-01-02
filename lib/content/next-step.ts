// Where a visitor goes from a free file, a guide or a calculator: the booking and
// quote page, which opens on the right form and says what they were reading.
// The details travel in the hash, so search engines see one /book page.

export type BookTab = "call" | "quote";

/** "templates/stock-inventory-template", "tool/erp-quote"… */
const FROM = /^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/;

export function bookHref(tab: BookTab, from?: string): string {
  return `/book#tab=${tab}${from ? `&from=${from}` : ""}`;
}

export function readBookHash(hash: string): { tab: BookTab; from?: string } {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const from = p.get("from") ?? "";
  return { tab: p.get("tab") === "quote" ? "quote" : "call", from: from.length <= 120 && FROM.test(from) ? from : undefined };
}
