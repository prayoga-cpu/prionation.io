// Pure phone-number logic behind components/ui/PhoneField.tsx: which country a
// visitor most likely dials from, what a typed or pasted number means, and the
// value each form sends. No React and no browser globals, so it is unit-tested
// (tests/forms/phone.test.ts).

import { COUNTRIES } from "./countries";

export type Country = { iso: string; dial: string; example: string };

/** What a form keeps in state. `country` is "" until the visitor picks one;
 *  until then the field shows a guess (see `guessCountry`). */
export type PhoneValue = { country: string; national: string };

export const EMPTY_PHONE: PhoneValue = { country: "", national: "" };

const BY_ISO = new Map<string, Country>(
  COUNTRIES.map(([iso, dial, example]) => [iso, { iso, dial, example }]),
);

export const ALL_COUNTRIES: readonly Country[] = [...BY_ISO.values()];

// Shown first in the list: the markets the site sells to, then the countries
// their owners most often call from.
export const PREFERRED_COUNTRIES = [
  "FR", "AU", "ID", "SG", "MY", "TH", "VN", "PH", "BE", "CH", "GB", "US",
] as const;

// Several territories share one calling code (+1, +7, +44…). When a number is
// pasted with its code, pick the country most people mean.
const MAIN_FOR_DIAL: Record<string, string> = {
  "1": "US", "7": "RU", "39": "IT", "44": "GB", "47": "NO", "61": "AU",
  "212": "MA", "262": "RE", "290": "SH", "358": "FI", "590": "GP", "599": "CW",
};

// Where the leading 0 is part of the number, not a trunk prefix to drop.
const KEEPS_LEADING_ZERO = new Set(["39", "378", "379"]);

const LOCALE_DEFAULT: Record<string, string> = { en: "AU", fr: "FR", id: "ID" };

// Time zone is a better hint than browser language: a browser set to "en-US"
// is common everywhere, a clock set to Asia/Jakarta is not.
const ZONE_COUNTRY: Record<string, string> = {
  "Europe/Paris": "FR", "Europe/Brussels": "BE", "Europe/Zurich": "CH",
  "Europe/Luxembourg": "LU", "Europe/Monaco": "MC", "Europe/London": "GB",
  "Europe/Dublin": "IE", "Europe/Berlin": "DE", "Europe/Madrid": "ES",
  "Europe/Rome": "IT", "Europe/Amsterdam": "NL", "Europe/Lisbon": "PT",
  "Indian/Reunion": "RE", "America/Guadeloupe": "GP", "America/Martinique": "MQ",
  "Pacific/Noumea": "NC", "Pacific/Tahiti": "PF",
  "Asia/Jakarta": "ID", "Asia/Pontianak": "ID", "Asia/Makassar": "ID", "Asia/Jayapura": "ID",
  "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Kuching": "MY",
  "Asia/Bangkok": "TH", "Asia/Ho_Chi_Minh": "VN", "Asia/Saigon": "VN",
  "Asia/Manila": "PH", "Asia/Hong_Kong": "HK", "Asia/Tokyo": "JP",
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dubai": "AE",
  "Pacific/Auckland": "NZ",
  "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US",
  "America/Los_Angeles": "US", "America/Phoenix": "US", "America/Anchorage": "US",
  "Pacific/Honolulu": "US", "America/Toronto": "CA", "America/Vancouver": "CA",
};

export function findCountry(iso: string): Country | undefined {
  return BY_ISO.get(iso.toUpperCase());
}

/** The country to show before the visitor has chosen one. Order: time zone,
 *  then the region in the browser's language tags, then the page locale. */
export function guessCountry(
  locale: string,
  timeZone?: string,
  languages: readonly string[] = [],
): string {
  if (timeZone) {
    const byZone = ZONE_COUNTRY[timeZone] ?? (timeZone.startsWith("Australia/") ? "AU" : undefined);
    if (byZone) return byZone;
  }
  for (const tag of languages) {
    const region = tag.split("-")[1]?.toUpperCase();
    // "en-US" is the factory setting of too many browsers to mean anything.
    if (region && region !== "US" && BY_ISO.has(region)) return region;
  }
  return LOCALE_DEFAULT[locale] ?? "FR";
}

/** The country a run of digits starts with, e.g. "33612…" → France. Calling
 *  codes are prefix-free, so the first (shortest) match is the only one. */
export function countryFromDigits(digits: string): Country | undefined {
  for (let len = 1; len <= 4 && len <= digits.length; len++) {
    const prefix = digits.slice(0, len);
    const main = MAIN_FOR_DIAL[prefix];
    if (main) return BY_ISO.get(main);
    const hit = ALL_COUNTRIES.find((c) => c.dial === prefix);
    if (hit) return hit;
  }
  return undefined;
}

/** Digits and single spaces only, for the number typed after the code. The
 *  separators people paste ("06.12.34", "(201) 555-0123") become spaces. */
function cleanNational(raw: string): string {
  return raw
    .replace(/[-.()/]/g, " ")
    .replace(/[^\d\s]/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^\s+/, "");
}

/**
 * Turns what was typed or pasted into the field into a value.
 *
 * A number that starts with "+" or "00" carries its own calling code: once
 * that code is complete the country switches to it and the code leaves the
 * input. While it is still being typed ("+3") the text stays as it is.
 */
export function applyInput(raw: string, current: PhoneValue): PhoneValue {
  const trimmed = raw.trimStart();
  const international = trimmed.startsWith("+") || trimmed.startsWith("00");
  if (!international) return { country: current.country, national: cleanNational(raw) };

  const digits = trimmed.replace(/^(\+|00)/, "").replace(/\D/g, "");
  const country = countryFromDigits(digits);
  if (!country) return { country: current.country, national: "+" + digits.slice(0, 4) };

  // Keep the visitor's own spacing for the part after the code.
  const afterCode = trimmed.replace(/^(\+|00)/, "");
  let seen = 0;
  let cut = 0;
  while (cut < afterCode.length && seen < country.dial.length) {
    if (/\d/.test(afterCode[cut])) seen++;
    cut++;
  }
  return { country: country.iso, national: cleanNational(afterCode.slice(cut)) };
}

/** The number without its calling code or trunk 0, digits only. */
export function nationalDigits(dial: string, national: string): string {
  const digits = national.replace(/\D/g, "");
  return KEEPS_LEADING_ZERO.has(dial) ? digits : digits.replace(/^0+/, "");
}

/** Six to fourteen digits after the code, fifteen in all at most (E.164). */
export function isPlausible(dial: string, national: string): boolean {
  if (national.trim().startsWith("+")) return false; // code still being typed
  const digits = nationalDigits(dial, national);
  return digits.length >= 6 && digits.length <= 14 && dial.length + digits.length <= 15;
}

/** "+33 612345678": calling code, a space, then the digits. "" when empty. */
export function toInternational(dial: string, national: string): string {
  const digits = nationalDigits(dial, national);
  return digits ? `+${dial} ${digits}` : "";
}

/** For search: lower-case, accents removed ("Réunion" matches "reunion"). */
export function normalise(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}
