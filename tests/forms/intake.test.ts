import { describe, it, expect } from 'vitest';
import { intakeSchema } from '@/lib/forms/schemas';
import { intakeToNotionProperties, intakeContact } from '@/lib/notion/mappers';

const VALID_BASE = {
  type: 'intake' as const,
  yourName: 'Sarah Tan',
  email: 'sarah@acme.com',
  whatsapp: '',
  company: 'Acme Logistics',
  teamSize: '20–50' as const,
  bottleneck: 'Orders are typed twice, in Excel and in WhatsApp.',
  source: 'LinkedIn',
  turnstileToken: 'mock-token',
};

describe('intakeSchema', () => {
  it('accepts a valid payload', () => {
    expect(intakeSchema.safeParse(VALID_BASE).success).toBe(true);
  });

  it('accepts WhatsApp without an email', () => {
    const result = intakeSchema.safeParse({ ...VALID_BASE, email: '', whatsapp: '+33 6 12 34 56 78' });
    expect(result.success).toBe(true);
  });

  it('accepts a payload with the optional fields left out', () => {
    const { whatsapp, source, ...rest } = VALID_BASE;
    void [whatsapp, source];
    expect(intakeSchema.safeParse(rest).success).toBe(true);
  });

  it('rejects a payload with neither email nor WhatsApp', () => {
    const result = intakeSchema.safeParse({ ...VALID_BASE, email: '', whatsapp: '' });
    expect(result.success).toBe(false);
  });

  it('rejects missing name', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, yourName: ' ' }).success).toBe(false);
  });

  it('rejects missing company', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, company: '' }).success).toBe(false);
  });

  it('rejects invalid email', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, email: 'not-an-email' }).success).toBe(false);
  });

  it('rejects a WhatsApp number that is not dialable', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, whatsapp: 'call me' }).success).toBe(false);
    expect(intakeSchema.safeParse({ ...VALID_BASE, whatsapp: '+33' }).success).toBe(false);
  });

  it('rejects an unknown team size', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, teamSize: '5000+' }).success).toBe(false);
  });

  it('accepts a one-sentence answer but rejects an empty one', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, bottleneck: 'Too many tools.' }).success).toBe(true);
    expect(intakeSchema.safeParse({ ...VALID_BASE, bottleneck: 'Slow' }).success).toBe(false);
  });

  it('rejects bottleneck over 2000 chars', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, bottleneck: 'A'.repeat(2001) }).success).toBe(false);
  });

  it('rejects honeypot with content', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, honeypot: 'bot-fill' }).success).toBe(false);
  });

  it('accepts empty honeypot', () => {
    expect(intakeSchema.safeParse({ ...VALID_BASE, honeypot: '' }).success).toBe(true);
  });
});

describe('intake → Notion', () => {
  const parse = (over: object) => intakeSchema.parse({ ...VALID_BASE, ...over });

  it('writes only existing PN_Intake columns', () => {
    const props = intakeToNotionProperties(parse({}));
    expect(Object.keys(props).sort()).toEqual(
      ['Bottleneck', 'Company', 'Email', 'Lead Name', 'Referral Source', 'Sync Status'],
    );
    expect(props.Bottleneck.rich_text[0].text.content).toContain('[Team size: 20–50]');
  });

  it('omits Email and carries WhatsApp in the lead name when only WhatsApp is given', () => {
    const p = parse({ email: '', whatsapp: '+62 812 3456 789' });
    const props = intakeToNotionProperties(p);
    expect('Email' in props).toBe(false);
    expect(props['Lead Name'].rich_text[0].text.content).toBe('Sarah Tan · WhatsApp +62 812 3456 789');
    expect(intakeContact(p)).toBe('Sarah Tan · WhatsApp +62 812 3456 789');
  });
});
