import { notion } from './client';
import { DB } from './databases';
import type { IntakePayload } from '@/lib/forms/types';
import { intakeContact } from './mappers';

export async function syncIntakeToSalesPipeline(
  payload: IntakePayload,
  intakePageId: string
): Promise<string> {
  const geography = inferGeography(payload);

  const notes = [
    `Auto-synced from PN_Intake (${intakePageId}).`,
    `Team size: ${payload.teamSize}`,
    `Offer: Blueprint Sprint enquiry`,
  ].join('\n');

  const page = await notion.pages.create({
    parent: { database_id: DB.SALES_PIPELINE },
    properties: {
      'Company': { title: [{ text: { content: payload.company } }] },
      'Contact': {
        rich_text: [{ text: { content: intakeContact(payload) } }],
      },
      'Geography': { select: { name: geography } },
      'Stage': { select: { name: 'Prospect' } },
      'Bottleneck': { rich_text: [{ text: { content: payload.bottleneck } }] },
      'Source': { select: { name: 'Intake Form' } },
      'Notes': { rich_text: [{ text: { content: notes } }] },
    },
  });

  return `https://www.notion.so/${page.id.replace(/-/g, '')}`;
}

// The form no longer asks where the lead is based, so the pipeline geography
// is a best guess from the WhatsApp country code, then the page language.
function inferGeography(p: IntakePayload): 'EU' | 'ID' | 'Other' {
  const phone = p.whatsapp.replace(/[^+0-9]/g, '');
  if (phone.startsWith('+62')) return 'ID';
  if (/^\+(33|32|31|34|39|49|351|352|353|43|45|46|48|358|420)/.test(phone)) return 'EU';
  if (p.landingLocale === 'id') return 'ID';
  if (p.landingLocale === 'fr') return 'EU';
  return 'Other';
}
