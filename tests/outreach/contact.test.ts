import { describe, expect, it } from "vitest";
import { telHref, whatsappHref, whatsappNumber } from "@/lib/outreach/contact";

describe("contact helpers", () => {
  it("builds a WhatsApp number from international formats", () => {
    expect(whatsappNumber("+33 6 31 39 78 29")).toBe("33631397829");
    expect(whatsappNumber("33629664739")).toBe("33629664739");
    expect(whatsappNumber("0033 6 12 79 88 89")).toBe("33612798889");
    expect(whatsappNumber("+336 85 34 59 96")).toBe("33685345996");
  });
  it("does not guess a country for a local number", () => {
    expect(whatsappNumber("06 29 66 47 39")).toBe("");
    expect(whatsappHref("03 9123 4567")).toBe("");
  });
  it("rejects too short or empty numbers", () => {
    expect(whatsappNumber("")).toBe("");
    expect(whatsappNumber("12345")).toBe("");
    expect(telHref("123")).toBe("");
  });
  it("keeps the plus in tel links", () => {
    expect(telHref("+61 3 8374 8200")).toBe("tel:+61383748200");
    expect(telHref("1300 714 212")).toBe("tel:1300714212");
    expect(whatsappHref("+61 3 8374 8200")).toBe("https://wa.me/61383748200");
  });
});
