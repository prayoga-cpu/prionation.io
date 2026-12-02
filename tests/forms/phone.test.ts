import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ALL_COUNTRIES,
  EMPTY_PHONE,
  PREFERRED_COUNTRIES,
  applyInput,
  countryFromDigits,
  findCountry,
  guessCountry,
  isPlausible,
  nationalDigits,
  normalise,
  toInternational,
} from "@/lib/forms/phone";
import { bookingSchema, intakeSchema } from "@/lib/forms/schemas";

describe("country data", () => {
  it("has a flag file for every country, and no duplicate", () => {
    const isos = ALL_COUNTRIES.map((c) => c.iso);
    expect(new Set(isos).size).toBe(isos.length);
    expect(isos.length).toBeGreaterThan(200);
    const missing = isos.filter(
      (iso) => !existsSync(join(process.cwd(), "public/flags", `${iso.toLowerCase()}.svg`)),
    );
    expect(missing).toEqual([]);
  });

  it("knows every preferred country and gives each a numeric calling code", () => {
    for (const iso of PREFERRED_COUNTRIES) expect(findCountry(iso), iso).toBeDefined();
    for (const c of ALL_COUNTRIES) expect(c.dial, c.iso).toMatch(/^\d{1,4}$/);
  });
});

describe("guessCountry", () => {
  it("trusts the time zone first", () => {
    expect(guessCountry("en", "Asia/Jakarta", ["en-US"])).toBe("ID");
    expect(guessCountry("id", "Europe/Paris", ["id-ID"])).toBe("FR");
    expect(guessCountry("fr", "Australia/Melbourne")).toBe("AU");
  });

  it("then a real region in the browser languages, but not en-US", () => {
    expect(guessCountry("en", "Africa/Nairobi", ["en-KE", "en"])).toBe("KE");
    expect(guessCountry("fr", "Etc/Unknown", ["en-US", "en"])).toBe("FR");
  });

  it("falls back to the page language", () => {
    expect(guessCountry("en")).toBe("AU");
    expect(guessCountry("fr")).toBe("FR");
    expect(guessCountry("id")).toBe("ID");
    expect(guessCountry("xx")).toBe("FR");
  });
});

describe("applyInput", () => {
  const fr = { country: "FR", national: "" };

  it("keeps digits and single spaces for a national number", () => {
    expect(applyInput("06 12  34-56.78abc", fr)).toEqual({ country: "FR", national: "06 12 34 56 78" });
  });

  it("switches country when a number is pasted with its code", () => {
    expect(applyInput("+62 812 3456 7890", fr)).toEqual({ country: "ID", national: "812 3456 7890" });
    expect(applyInput("0033 6 12 34 56 78", EMPTY_PHONE)).toEqual({ country: "FR", national: "6 12 34 56 78" });
    expect(applyInput("+1 (201) 555-0123", fr)).toEqual({ country: "US", national: "201 555 0123" });
    expect(applyInput("+44 7400 123456", fr)).toEqual({ country: "GB", national: "7400 123456" });
  });

  it("leaves an unfinished code in place until it means something", () => {
    expect(applyInput("+3", fr)).toEqual({ country: "FR", national: "+3" });
    expect(applyInput("+33", fr)).toEqual({ country: "FR", national: "" });
    expect(applyInput("+35", fr)).toEqual({ country: "FR", national: "+35" });
    expect(applyInput("+351", fr)).toEqual({ country: "PT", national: "" });
  });
});

describe("countryFromDigits", () => {
  it("picks the main country of a shared calling code", () => {
    expect(countryFromDigits("12015550123")?.iso).toBe("US");
    expect(countryFromDigits("79123456789")?.iso).toBe("RU");
    expect(countryFromDigits("61412345678")?.iso).toBe("AU");
  });

  it("returns nothing for digits that start no calling code", () => {
    expect(countryFromDigits("0")).toBeUndefined();
    expect(countryFromDigits("")).toBeUndefined();
  });
});

describe("what the forms send", () => {
  it("drops the trunk 0, except where it belongs to the number", () => {
    expect(nationalDigits("33", "06 12 34 56 78")).toBe("612345678");
    expect(nationalDigits("62", "0812-3456-7890")).toBe("81234567890");
    expect(nationalDigits("39", "06 1234 5678")).toBe("0612345678");
  });

  it("accepts six to fourteen digits and refuses a half-typed code", () => {
    expect(isPlausible("33", "6 12 34 56 78")).toBe(true);
    expect(isPlausible("33", "12345")).toBe(false);
    expect(isPlausible("33", "+3")).toBe(false);
    expect(isPlausible("1", "123456789012345")).toBe(false);
  });

  it("produces values both form schemas accept", () => {
    const whatsapp = toInternational("33", "06 12 34 56 78");
    expect(whatsapp).toBe("+33 612345678");
    expect(toInternational("33", "")).toBe("");
    expect(intakeSchema.shape.whatsapp.safeParse(whatsapp).success).toBe(true);
    expect(bookingSchema.shape.countryCode.safeParse("+33").success).toBe(true);
    expect(bookingSchema.shape.whatsapp.safeParse(nationalDigits("33", "06 12 34 56 78")).success).toBe(true);
  });
});

describe("normalise", () => {
  it("ignores case and accents", () => {
    expect(normalise("  Réunion ")).toBe("reunion");
    expect(normalise("Côte d’Ivoire")).toBe("cote d’ivoire");
  });
});
