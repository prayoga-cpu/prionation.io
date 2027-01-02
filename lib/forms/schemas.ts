import { z } from 'zod';
import { isValidTimeZone } from '@/lib/cal/format';

const turnstileToken = z.string().min(1, 'Turnstile token required');
const honeypot = z.string().max(0, 'Bot detected').optional();

// Blueprint Sprint enquiry: four things to fill in (name, a way to reach the
// person, company + team size, what slows them down). TEAM_SIZES (in
// ./team-sizes, zod-free so client forms can import it without bundling zod)
// are the canonical values sent by every locale.
import { TEAM_SIZES } from './team-sizes';
export { TEAM_SIZES };

export const intakeSchema = z.object({
  type: z.literal('intake'),
  yourName: z.string().trim().min(1).max(120),
  // Email or WhatsApp: either is enough, at least one is required (see refine).
  email: z.union([z.string().email(), z.literal('')]).optional().default(''),
  whatsapp: z
    .union([
      z
        .string()
        .trim()
        .regex(/^\+?[0-9 ().-]{6,24}$/, 'Phone number: digits, spaces, + . - ( ) only')
        .refine((v) => v.replace(/\D/g, '').length >= 6, 'Phone number too short'),
      z.literal(''),
    ])
    .optional()
    .default(''),
  company: z.string().trim().min(1).max(200),
  teamSize: z.enum(TEAM_SIZES),
  bottleneck: z.string().trim().min(10, 'Please describe in at least 10 characters').max(2000),
  source: z.string().max(200).optional().default(''),
  // Machine attribution — auto-captured client-side (lib/analytics/attribution).
  // All optional, no PII; folded into the "Referral Source" Notion field.
  utmSource: z.string().max(200).optional(),
  utmMedium: z.string().max(200).optional(),
  utmCampaign: z.string().max(200).optional(),
  utmTerm: z.string().max(200).optional(),
  utmContent: z.string().max(200).optional(),
  referrer: z.string().max(500).optional(),
  landingPath: z.string().max(300).optional(),
  landingLocale: z.string().max(20).optional(),
  channel: z.string().max(40).optional(),
  // Language of the page the form was sent from: picks the follow-up emails.
  locale: z.enum(['en', 'fr', 'id']).optional(),
  // Meta Conversions API (lib/analytics/meta-capi.ts). The browser sends these
  // only when advertising measurement is allowed for this visitor; without
  // adConsent the server reports nothing to Meta.
  adConsent: z.boolean().optional(),
  metaEventId: z.string().max(64).optional(),
  fbp: z.string().max(200).optional(),
  fbc: z.string().max(300).optional(),
  pageUrl: z.string().url().max(500).optional(),
  turnstileToken,
  honeypot,
}).refine((p) => p.email !== '' || p.whatsapp !== '', {
  message: 'Email or WhatsApp is required',
  path: ['email'],
});

export const bookingSchema = z.object({
  type: z.literal('booking'),
  fullName: z.string().min(1).max(120),
  email: z.string().email(),
  countryCode: z.string().regex(/^\+\d{1,4}$/, 'Country code must be +XX format'),
  whatsapp: z.string().regex(/^\d{6,15}$/, 'WhatsApp number digits only'),
  // Exact slot start as returned by /api/cal/slots (ISO 8601 with offset). This
  // is what actually gets booked on Cal.com; selectedDate/selectedTime are the
  // same instant rendered in the visitor's zone and are re-derived server-side.
  slotStart: z.string().datetime({ offset: true }),
  selectedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'ISO date format'),
  selectedTime: z.string().min(1).max(40),
  timezone: z
    .string()
    .min(1)
    .max(60)
    .refine((tz) => isValidTimeZone(tz), 'Unknown time zone'),
  // Machine attribution (lib/analytics/attribution), forwarded to Cal.com metadata.
  channel: z.string().max(40).optional(),
  utmSource: z.string().max(200).optional(),
  utmCampaign: z.string().max(200).optional(),
  // The free file, guide or tool the visitor came from (lib/content/next-step.ts).
  topic: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)?$/).max(120).optional(),
  turnstileToken,
  honeypot,
});

// Call-back request from the /start sales page ("Être rappelé(e)"). Phone is
// free-form (French or international formats) but limited to dialable chars.
export const CALLBACK_SLOTS = ['asap', 'tomorrow_morning', 'tomorrow_afternoon'] as const;

export const callbackSchema = z.object({
  type: z.literal('callback'),
  firstName: z.string().trim().min(1).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ().-]{6,24}$/, 'Phone number: digits, spaces, + . - ( ) only')
    .refine((v) => v.replace(/\D/g, '').length >= 6, 'Phone number too short'),
  company: z.string().trim().max(120).optional().default(''),
  slot: z.enum(CALLBACK_SLOTS),
  locale: z.enum(['en', 'fr', 'id']),
  placement: z.string().max(20).optional(),
  ref: z.string().regex(/^[A-Z0-9]{1,4}$/).optional(),
  utmCampaign: z.string().max(200).optional(),
  utmContent: z.string().max(200).optional(),
  turnstileToken,
  honeypot,
});

export const careerSchema = z.object({
  type: z.literal('career'),
  fullName: z.string().min(1).max(120),
  email: z.string().email(),
  linkedin: z.string().url(),
  position: z.enum([
    'AI Product Engineer',
    'AI Growth Operator',
    'AI Experience Designer',
    'AI Delivery Lead',
    'Open Application',
  ]),
  portfolio: z.string().url().optional(),
  basedIn: z.string().min(1).max(200),
  cvUrl: z.string().url(),
  turnstileToken,
  honeypot,
});

export const waitlistSchema = z.object({
  type: z.literal('waitlist'),
  email: z.string().email(),
  sourceFeature: z.enum([
    'AI Consultation',
    'Express Site',
    'Foundation Stats',
    'Intelligence Briefings',
    'Engineer Path',
    'Other',
  ]),
  turnstileToken,
  honeypot,
});

export type IntakePayload = z.infer<typeof intakeSchema>;
export type BookingPayload = z.infer<typeof bookingSchema>;
export type CallbackPayload = z.infer<typeof callbackSchema>;
export type CareerPayload = z.infer<typeof careerSchema>;
export type WaitlistPayload = z.infer<typeof waitlistSchema>;
