// Ways to reach a lead from a phone: a call, a WhatsApp chat, a mail. Pure
// helpers so the lead page can show one-tap buttons for what the lead really has.

/**
 * The number WhatsApp wants: digits only, with the country code. A number that
 * starts with a single 0 has no country code we can know, so it gives "" (no
 * guess): the Call button still works for it.
 */
export function whatsappNumber(phone: string): string {
  const raw = phone.trim();
  if (!raw) return "";
  let d = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) d = d.slice(2);
  else if (raw.startsWith("0")) return "";
  return d.length >= 9 && d.length <= 15 ? d : "";
}

/** `tel:` target: keeps a leading + and the digits. */
export function telHref(phone: string): string {
  const raw = phone.trim();
  const d = raw.replace(/\D/g, "");
  if (d.length < 6) return "";
  return `tel:${raw.startsWith("+") ? "+" : ""}${d}`;
}

export function whatsappHref(phone: string): string {
  const n = whatsappNumber(phone);
  return n ? `https://wa.me/${n}` : "";
}
