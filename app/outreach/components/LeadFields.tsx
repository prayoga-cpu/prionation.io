import { AUDIENCES, AUDIENCE_LABEL, CHANNELS, CLIENTS, MARKETS, PLATFORMS, type Lead } from "@/lib/outreach/types";
import { Field, Select, inputCls } from "./ui";

// The fields of a lead, used by both "Add a lead" and the lead's own page.
export function LeadFields({ lead }: { lead?: Lead }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Name"><input name="name" required defaultValue={lead?.name} className={inputCls} /></Field>
      <Field label="Role"><input name="role" defaultValue={lead?.role} className={inputCls} placeholder="Owner" /></Field>
      <Field label="Company / venue"><input name="company" defaultValue={lead?.company} className={inputCls} /></Field>
      <Field label="Client"><Select name="client" options={CLIENTS} defaultValue={lead?.client ?? "PRIONATION"} /></Field>
      <Field label="Audience">
        <select name="audience" defaultValue={lead?.audience ?? "G"} className={`${inputCls} [color-scheme:dark]`}>
          {AUDIENCES.map((a) => <option key={a} value={a}>{a} · {AUDIENCE_LABEL[a]}</option>)}
        </select>
      </Field>
      <Field label="Market"><Select name="market" options={MARKETS} defaultValue={lead?.market} blank="–" /></Field>
      <Field label="Found on"><Select name="platform" options={PLATFORMS} defaultValue={lead?.platform} blank="–" /></Field>
      <Field label="Channel"><Select name="channel" options={CHANNELS} defaultValue={lead?.channel ?? "LinkedIn"} /></Field>
      <Field label="Profile link"><input name="profileUrl" type="url" inputMode="url" autoCapitalize="off" autoCorrect="off" defaultValue={lead?.profileUrl} className={inputCls} placeholder="https://" /></Field>
      <Field label="Email"><input name="email" type="email" inputMode="email" autoCapitalize="off" autoCorrect="off" defaultValue={lead?.email} className={inputCls} /></Field>
      <Field label="Phone / WhatsApp"><input name="phone" type="tel" inputMode="tel" defaultValue={lead?.phone} className={inputCls} /></Field>
      <Field label="Other contact"><input name="otherContact" autoCapitalize="off" autoCorrect="off" defaultValue={lead?.otherContact} className={inputCls} placeholder="@instagram" /></Field>
      <div className="sm:col-span-2 lg:col-span-3">
        <Field label="Personal detail" hint="A real detail from their profile, post or website. It replaces the [brackets] you fill by hand.">
          <input name="detail" defaultValue={lead?.detail} className={inputCls} placeholder="Opened a 3rd venue in Fitzroy, Oct 2026" />
        </Field>
      </div>
      <div className="sm:col-span-2 lg:col-span-3">
        <Field label="Notes"><textarea name="notes" rows={2} defaultValue={lead?.notes} className={inputCls} /></Field>
      </div>
    </div>
  );
}
