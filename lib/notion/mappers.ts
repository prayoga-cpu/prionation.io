import type { IntakePayload, BookingPayload, CallbackPayload, CareerPayload, WaitlistPayload } from '@/lib/forms/types';

// Combine the human self-reported source with auto-captured machine attribution
// into the existing "Referral Source" rich_text (no new Notion column needed, so
// the live intake sync can never break on a missing property). Format:
//   "<human source> · [auto] channel=organic; utm_source=google; ref=…; landing=/en"
function referralSourceText(p: IntakePayload): string {
  const human = (p.source ?? '').trim();
  const auto: string[] = [];
  if (p.channel) auto.push(`channel=${p.channel}`);
  if (p.utmSource) auto.push(`utm_source=${p.utmSource}`);
  if (p.utmMedium) auto.push(`utm_medium=${p.utmMedium}`);
  if (p.utmCampaign) auto.push(`utm_campaign=${p.utmCampaign}`);
  if (p.utmTerm) auto.push(`utm_term=${p.utmTerm}`);
  if (p.utmContent) auto.push(`utm_content=${p.utmContent}`);
  if (p.referrer) auto.push(`ref=${p.referrer}`);
  if (p.landingPath) auto.push(`landing=${p.landingPath}`);
  const machine = auto.length ? `[auto] ${auto.join('; ')}` : '';
  return [human, machine].filter(Boolean).join(' · ');
}

export function intakeLeadName(p: IntakePayload): string {
  return p.whatsapp ? `${p.yourName} · WhatsApp ${p.whatsapp}` : p.yourName;
}

// Every way we have to reach the lead, for notifications and the pipeline.
export function intakeContact(p: IntakePayload): string {
  return [p.yourName, p.email, p.whatsapp && `WhatsApp ${p.whatsapp}`].filter(Boolean).join(' · ');
}

export function intakeToNotionProperties(p: IntakePayload) {
  // The 4-field Blueprint Sprint form writes into the EXISTING PN_Intake columns
  // only (no new Notion column, so the live sync can never break on a missing
  // property). WhatsApp rides in "Lead Name" and the team size leads the
  // "Bottleneck" text; the old qualification columns (Location, Revenue Stage,
  // Why Now, Budget Confirmed, Start Window) are simply left empty.
  return {
    'Company': { title: [{ text: { content: p.company } }] },
    'Lead Name': { rich_text: [{ text: { content: intakeLeadName(p) } }] },
    ...(p.email ? { 'Email': { email: p.email } } : {}),
    'Bottleneck': {
      rich_text: [{ text: { content: `[Team size: ${p.teamSize}] ${p.bottleneck}` } }],
    },
    'Referral Source': { rich_text: [{ text: { content: referralSourceText(p) } }] },
    'Sync Status': { select: { name: 'Pending' } },
  };
}

export function bookingToNotionProperties(p: BookingPayload) {
  return {
    'Full Name': { title: [{ text: { content: p.fullName } }] },
    'Email': { email: p.email },
    'WhatsApp': { phone_number: `${p.countryCode}${p.whatsapp}` },
    // Full ISO start (with the visitor's offset) so Notion shows the exact time.
    'Session Date': { date: { start: p.slotStart } },
    'Session Time': { rich_text: [{ text: { content: p.selectedTime } }] },
    'Timezone': { rich_text: [{ text: { content: p.timezone } }] },
    'Status': { select: { name: 'New' } },
  };
}

export const CALLBACK_SLOT_LABELS: Record<CallbackPayload['slot'], string> = {
  asap: 'As soon as possible (business hours, Paris)',
  tomorrow_morning: 'Tomorrow morning (Paris)',
  tomorrow_afternoon: 'Tomorrow afternoon (Paris)',
};

// Call-back requests from /start go into PN_Bookings with the existing columns
// (no new Notion property, so the live table can't break): the phone goes in
// "WhatsApp" (a phone-number column), the request date in "Session Date", and
// "Session Time" says it is a call-back plus the slot and source button.
export function callbackToNotionProperties(p: CallbackPayload, requestDay: string) {
  const name = p.company ? `${p.firstName} · ${p.company}` : p.firstName;
  const source = [`button ${p.placement ?? '-'}`, `ref ${p.ref ?? 'O'}`, p.utmCampaign ? `campaign ${p.utmCampaign}` : '']
    .filter(Boolean)
    .join(', ');
  return {
    'Full Name': { title: [{ text: { content: name } }] },
    'Email': { email: null },
    'WhatsApp': { phone_number: p.phone },
    'Session Date': { date: { start: requestDay } },
    'Session Time': { rich_text: [{ text: { content: `Call-back /start · ${CALLBACK_SLOT_LABELS[p.slot]} · ${source}` } }] },
    'Timezone': { rich_text: [{ text: { content: 'Europe/Paris' } }] },
    'Status': { select: { name: 'New' } },
  };
}

export function careerToNotionProperties(p: CareerPayload) {
  return {
    'Applicant Name': { title: [{ text: { content: p.fullName } }] },
    'Email': { email: p.email },
    'LinkedIn': { url: p.linkedin },
    'Position': { select: { name: p.position } },
    'Portfolio': { url: p.portfolio ?? null },
    'Location': { rich_text: [{ text: { content: p.basedIn } }] },
    'CV/Resume': { url: p.cvUrl },
    'Status': { select: { name: 'New' } },
  };
}

export function waitlistToNotionProperties(p: WaitlistPayload) {
  return {
    'Email': { title: [{ text: { content: p.email } }] },
    'Status': { select: { name: 'Subscribed' } },
    'Source Feature': { select: { name: p.sourceFeature } },
    'Notified On Launch': { checkbox: false },
  };
}
