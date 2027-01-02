"use client";

import React, { useState, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Icon } from "../../icons";
import { Btn } from "../../ui/Atoms";
import { PhoneField, usePhoneCountry } from "../../ui/PhoneField";
import { formatEmail } from "@/lib/forms/format";
import { EMPTY_PHONE, isPlausible, toInternational, type PhoneValue } from "@/lib/forms/phone";
import { trackEvent } from "@/lib/analytics/events";
import { getAttribution } from "@/lib/analytics/attribution";
import { trackingAllowed } from "@/lib/analytics/consent";
import { TEAM_SIZES } from "@/lib/forms/team-sizes";
import { CONTACT_EMAIL } from "@/lib/seo/site";
import { bookHref } from "@/lib/content/next-step";

const isDev = process.env.NODE_ENV !== "production";
const securityEnabled = process.env.NEXT_PUBLIC_SECURITY_ENABLED !== "false";

type FormState = {
  yourName: string;
  email: string;
  whatsapp: string;
  company: string;
  teamSize: string;
  bottleneck: string;
};
type FieldKey = keyof FormState;

const EMPTY_FORM: FormState = {
  yourName: "", email: "", whatsapp: "", company: "", teamSize: "", bottleneck: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BOTTLENECK_MIN = 10;

// 16px on a phone: below that, iOS Safari zooms the page in when a field is focused.
const INPUT_CLS =
  "w-full bg-transparent text-white font-sans text-[16px] sm:text-[15px] py-3 border-0 border-b rounded-none outline-none transition-colors duration-fast placeholder:text-muted focus:border-accent relative z-20";

function FLabel({ n, htmlFor, children }: { n: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block font-pixel text-[10px] tracking-[0.14em] text-soft mb-2.5 uppercase relative z-20">
      <span className="text-accent mr-2">/{n}</span> {children}
    </label>
  );
}

function FError({ children }: { children: React.ReactNode }) {
  return (
    <div role="alert" className="mt-2 font-pixel text-[9px] tracking-[0.14em] text-accent uppercase relative z-20">
      {children}
    </div>
  );
}

/**
 * The Blueprint Sprint enquiry form: name, email or WhatsApp, company and team
 * size, and what slows the team down. Used in the homepage Engage section and on
 * /blueprint-sprint; `placement` tags the analytics event with where it was sent.
 */
// Mirrors the server switch in lib/notify/followup.ts: when the follow-up
// emails are on, the form says so before the visitor sends it.
const FOLLOWUPS_ON = process.env.NEXT_PUBLIC_FOLLOWUP_EMAILS === "on";

export function BlueprintForm({ onSubmitted, placement, topic }: { onSubmitted: () => void; placement: string; topic?: string }) {
  const t = useTranslations("BlueprintForm");
  const locale = useLocale();
  const teamSizeLabels = t.raw("team_sizes") as string[];

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<FieldKey | "contact", boolean>>>({});
  const [apiError, setApiError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState(!securityEnabled || isDev ? "dev-bypass" : "");
  const turnstileRef = useRef<TurnstileInstance>(null);

  // The WhatsApp number lives beside the form: its country and what was typed
  // after the calling code. `form.whatsapp` stays "" and is not used.
  const [phone, setPhone] = useState<PhoneValue>(EMPTY_PHONE);
  const phoneCountry = usePhoneCountry(phone);
  const whatsappValue = () => toInternational(phoneCountry.dial, phone.national);

  const u = (k: FieldKey, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: false, ...(k === "email" || k === "whatsapp" ? { contact: false } : {}) }));
    if (apiError) setApiError(false);
  };

  const validate = () => {
    const errs: Partial<Record<FieldKey | "contact", boolean>> = {};
    if (!form.yourName.trim()) errs.yourName = true;
    if (!form.company.trim()) errs.company = true;
    if (!form.teamSize) errs.teamSize = true;
    if (form.bottleneck.trim().length < BOTTLENECK_MIN) errs.bottleneck = true;
    const email = form.email.trim();
    const typedPhone = phone.national.trim() !== "";
    if (!email && !typedPhone) errs.contact = true;
    if (email && !EMAIL_RE.test(email)) errs.email = true;
    if (typedPhone && !isPlausible(phoneCountry.dial, phone.national)) errs.whatsapp = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const resetTurnstile = () => {
    turnstileRef.current?.reset();
    setTurnstileToken(isDev ? "dev-bypass" : "");
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError(false);
    const attribution = getAttribution();
    // Advertising measurement (Meta): the same id goes to the pixel and, through
    // our server, to Meta's Conversions API, so Meta counts the lead once. Sent
    // only where measurement is allowed (outside consent regions, or accepted).
    const adConsent = trackingAllowed();
    const metaEventId = adConsent ? crypto.randomUUID() : undefined;
    const cookie = (name: string) =>
      document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
    try {
      const res = await fetch("/api/forms/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "intake",
          yourName: form.yourName.trim(),
          email: form.email.trim(),
          whatsapp: whatsappValue(),
          company: form.company.trim(),
          teamSize: form.teamSize,
          bottleneck: form.bottleneck.trim(),
          ...(topic ? { source: `From ${topic}` } : {}),
          ...attribution,
          landingLocale: attribution.landingLocale ?? locale,
          locale,
          ...(adConsent
            ? { adConsent, metaEventId, fbp: cookie("_fbp"), fbc: cookie("_fbc"), pageUrl: window.location.href.split("#")[0].slice(0, 500) }
            : {}),
          turnstileToken,
          honeypot,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        console.error("[intake] submit error", data.error);
        setApiError(true);
        resetTurnstile();
        return;
      }
      // Conversion analytics. Wrapped so a tracking failure never blocks success.
      try {
        trackEvent("intake_submit", {
          teamSize: form.teamSize,
          placement,
          topic: topic ?? "-",
          contact: form.email.trim() ? (whatsappValue() ? "both" : "email") : "whatsapp",
          channel: attribution.channel ?? "unknown",
        });
        (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.(
          "track",
          "Lead",
          { content_name: "Blueprint Sprint enquiry", content_category: form.teamSize },
          metaEventId ? { eventID: metaEventId } : undefined,
        );
      } catch (e) {
        console.warn("[intake] analytics event failed", e);
      }
      onSubmitted();
    } catch (err) {
      console.error("[intake] network error", err);
      setApiError(true);
      resetTurnstile();
    } finally {
      setLoading(false);
    }
  };

  const border = (bad?: boolean) => (bad ? "border-accent" : "border-line-soft");

  return (
    <form
      noValidate
      onSubmit={(e) => { e.preventDefault(); submit(); }}
    >
      <div className="flex gap-x-7 gap-y-2 flex-wrap font-pixel text-[10px] tracking-[0.15em] text-muted mb-8 relative z-20">
        <span>{t("meta_fields")} · <b className="text-white font-normal">4</b></span>
        <span>{t("meta_response")} · <b className="text-white font-normal">{t("response")}</b></span>
        <span>{t("meta_email")} · <b className="text-white font-normal">{CONTACT_EMAIL}</b></span>
      </div>

      <div className="grid gap-7 mb-10 relative z-20">
        <div>
          <FLabel n="01" htmlFor={`bp-name-${placement}`}>{t("labels.name")}</FLabel>
          <input
            id={`bp-name-${placement}`} type="text" autoComplete="name" value={form.yourName}
            onChange={(e) => u("yourName", e.target.value)} placeholder={t("placeholders.name")}
            aria-invalid={!!errors.yourName}
            className={`${INPUT_CLS} ${border(errors.yourName)}`}
          />
          {errors.yourName && <FError>{t("errors.required")}</FError>}
        </div>

        <div>
          <FLabel n="02">{t("labels.contact")}</FLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            <input
              type="email" autoComplete="email" value={form.email} aria-label={t("placeholders.email")}
              onChange={(e) => u("email", formatEmail(e.target.value))} placeholder={t("placeholders.email")}
              aria-invalid={!!(errors.email || errors.contact)}
              className={`${INPUT_CLS} ${border(errors.email || errors.contact)}`}
            />
            <PhoneField
              value={phone}
              onChange={(next) => {
                setPhone(next);
                setErrors((e) => ({ ...e, whatsapp: false, contact: false }));
                if (apiError) setApiError(false);
              }}
              invalid={!!(errors.whatsapp || errors.contact)}
              ariaLabel={t("labels.whatsapp")}
              placeholder={(example) => t("placeholders.whatsapp", { example })}
            />
          </div>
          {errors.contact ? <FError>{t("errors.contact")}</FError>
            : errors.email ? <FError>{t("errors.email")}</FError>
            : errors.whatsapp ? <FError>{t("errors.whatsapp")}</FError>
            : <p className="mt-2 text-[12px] text-muted relative z-20">{t("contact_hint")}</p>}
        </div>

        <div>
          <FLabel n="03" htmlFor={`bp-company-${placement}`}>{t("labels.company")}</FLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            <input
              id={`bp-company-${placement}`} type="text" autoComplete="organization" value={form.company}
              onChange={(e) => u("company", e.target.value)} placeholder={t("placeholders.company")}
              aria-invalid={!!errors.company}
              className={`${INPUT_CLS} ${border(errors.company)}`}
            />
            <div className="relative z-20">
              <select
                value={form.teamSize} onChange={(e) => u("teamSize", e.target.value)}
                aria-label={t("placeholders.team_size")} aria-invalid={!!errors.teamSize}
                className={`w-full bg-transparent font-sans text-[16px] sm:text-[15px] py-3 border-0 border-b rounded-none outline-none transition-colors duration-fast focus:border-accent appearance-none pr-[30px] cursor-pointer ${border(errors.teamSize)} ${form.teamSize ? "text-white" : "text-muted"}`}
              >
                <option value="" disabled className="bg-card text-white">{t("placeholders.team_size")}</option>
                {TEAM_SIZES.map((value, i) => (
                  <option key={value} value={value} className="bg-card text-white">{teamSizeLabels[i] ?? value}</option>
                ))}
              </select>
              <span className="absolute right-0 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
                <Icon name="chevron-down" size={14} />
              </span>
            </div>
          </div>
          {(errors.company || errors.teamSize) && <FError>{t("errors.required")}</FError>}
        </div>

        <div>
          <FLabel n="04" htmlFor={`bp-bottleneck-${placement}`}>{t("labels.bottleneck")}</FLabel>
          <textarea
            id={`bp-bottleneck-${placement}`} rows={3} value={form.bottleneck}
            onChange={(e) => u("bottleneck", e.target.value)} placeholder={t("placeholders.bottleneck")}
            aria-invalid={!!errors.bottleneck}
            className={`${INPUT_CLS} resize-y leading-[1.5] min-h-[80px] ${border(errors.bottleneck)}`}
          />
          {errors.bottleneck && <FError>{t("errors.bottleneck")}</FError>}
        </div>
      </div>

      <input
        type="text" name="_hp" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }}
      />

      <div className="flex items-center gap-4 flex-wrap relative z-20">
        {securityEnabled && !isDev && (
          <Turnstile
            ref={turnstileRef}
            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
            options={{ size: "invisible" }}
            onSuccess={(token) => setTurnstileToken(token)}
            onError={() => { console.warn("[turnstile] error"); setTurnstileToken(""); }}
            onExpire={() => { turnstileRef.current?.reset(); setTurnstileToken(""); }}
          />
        )}
        <Btn variant="primary" type="submit" disabled={loading || (securityEnabled && !isDev && !turnstileToken)}>
          {loading ? t("sending") : <>{t("submit")} <span className="text-[12px] opacity-80">→</span></>}
        </Btn>
        <span className="text-[12px] text-muted">{t("submit_note")}</span>
      </div>
      {FOLLOWUPS_ON && <p className="mt-3 text-[12px] leading-[1.5] text-muted">{t("followup_note")}</p>}
      {apiError && <FError>{t("errors.api")}</FError>}

      <div className="mt-14 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-20">
        <div>
          <div className="font-pixel text-[9px] tracking-[0.16em] text-muted uppercase mb-1.5">{t("call_label")}</div>
          <a href={`/${locale}${bookHref("call", topic)}`} className="max-sm:inline-block max-sm:py-1.5 max-sm:min-h-8 text-accent hover:opacity-85 text-[14px] transition-opacity">
            {t("call_cta")} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="text-left sm:text-right">
          <div className="font-pixel text-[9px] tracking-[0.16em] text-muted uppercase mb-1.5">{t("email_us")}</div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="max-sm:inline-block max-sm:py-1.5 max-sm:min-h-8 text-accent hover:opacity-85 text-[14px] transition-opacity">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </form>
  );
}
