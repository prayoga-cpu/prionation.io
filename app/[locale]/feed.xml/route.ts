import { routing } from "@/i18n/routing";
import { SITE_URL, SITE_NAME } from "@/lib/seo/site";
import { getPublishedPages } from "@/lib/content/pages";
import { pagesContent } from "@/lib/content/text";

// RSS 2.0 feed of the published guides, case studies, frameworks and articles,
// one per language: /en/feed.xml, /fr/feed.xml, /id/feed.xml. Feed readers,
// newsletter tools and syndication services read it to pick up new pages
// without crawling the site. Built from the same manifest as the sitemap, so a
// page appears here the moment it is published.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const DESCRIPTION: Record<string, string> = {
  en: "Guides and case studies for owners replacing spreadsheets with their own operations system.",
  fr: "Guides et études de cas pour les dirigeants qui remplacent leurs fichiers Excel par leur propre logiciel métier.",
  id: "Panduan dan studi kasus untuk pemilik usaha yang mengganti spreadsheet dengan sistem operasional sendiri.",
};

// "2026-12-02" → "Wed, 02 Dec 2026 00:00:00 GMT" (RSS wants RFC 822 dates).
const rfc822 = (isoDate: string) => new Date(`${isoDate.slice(0, 10)}T00:00:00Z`).toUTCString();

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  const content = pagesContent[locale] ?? pagesContent.en;

  const items = getPublishedPages()
    .map((p) => {
      const section = p.section as "showcases" | "frameworks" | "guides" | "intelligence";
      const text = content[section]?.[p.slug];
      return {
        url: `${SITE_URL}/${locale}/${p.section}/${p.slug}`,
        title: text?.h1 ?? p.seoTitle,
        description: text?.tldr ?? text?.metaDescription ?? p.metaDescription,
        date: p.updatedAt || p.publishedAt,
        section: p.section,
      };
    })
    .filter((i) => i.date)
    .sort((a, b) => b.date.localeCompare(a.date));

  const self = `${SITE_URL}/${locale}/feed.xml`;
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
    `  <channel>\n` +
    `    <title>${esc(SITE_NAME)}</title>\n` +
    `    <link>${SITE_URL}/${locale}</link>\n` +
    `    <description>${esc(DESCRIPTION[locale] ?? DESCRIPTION.en)}</description>\n` +
    `    <language>${locale}</language>\n` +
    `    <atom:link href="${self}" rel="self" type="application/rss+xml"/>\n` +
    (items[0] ? `    <lastBuildDate>${rfc822(items[0].date)}</lastBuildDate>\n` : "") +
    items
      .map(
        (i) =>
          `    <item>\n` +
          `      <title>${esc(i.title)}</title>\n` +
          `      <link>${i.url}</link>\n` +
          `      <guid isPermaLink="true">${i.url}</guid>\n` +
          `      <pubDate>${rfc822(i.date)}</pubDate>\n` +
          `      <category>${esc(i.section)}</category>\n` +
          `      <description>${esc(i.description)}</description>\n` +
          `    </item>\n`,
      )
      .join("") +
    `  </channel>\n` +
    `</rss>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
