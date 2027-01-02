import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo/site";
import { getPublishedPages, latestPublishedDate } from "@/lib/content/pages";
import { SITEMAP_SECTIONS, SITEMAP_IDS } from "@/lib/seo/sitemap-sections";
import { templateImages } from "@/lib/content/template-images";

// Child sitemaps served at /sitemap/<id>.xml (referenced by the index at
// /sitemap.xml). id 0 = core/standalone pages; 1..N = one content section each.
// Rendered by hand so each <url> keeps its hreflang alternates — the same shape
// the previous metadata sitemap emitted.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SITEMAP_IDS.map((id) => ({ id: `${id}.xml` }));
}

type Entry = {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: number;
  lastmod?: string;
  // Pictures shown on the page, per locale (Google image sitemap).
  images?: (locale: string) => string[];
};

function coreEntries(): Entry[] {
  // Standalone pages have no PageMeta; use the newest real content date as an
  // honest, stable <lastmod> (advances only when published content changes).
  const lastmod = latestPublishedDate();
  return [
    { path: "", changefreq: "weekly", priority: 1.0, lastmod },
    { path: "/blueprint-sprint", changefreq: "monthly", priority: 0.95, lastmod },
    { path: "/book", changefreq: "monthly", priority: 0.8, lastmod },
    { path: "/about", changefreq: "monthly", priority: 0.8, lastmod },
    {
      path: "/ai-product-engineering-for-mid-market-companies",
      changefreq: "monthly",
      priority: 0.95,
      lastmod,
    },
    { path: "/ai-product-engineering-for-mid-market-companies/glossary", changefreq: "monthly", priority: 0.7, lastmod },
    // Section index pages: each lists and links every page of its section.
    ...SITEMAP_SECTIONS.map((s) => ({
      path: `/${s}`,
      changefreq: "monthly" as const,
      priority: 0.6,
      lastmod,
    })),
  ];
}

function sectionEntries(index: number): Entry[] {
  const section = SITEMAP_SECTIONS[index];
  if (!section) return [];
  return getPublishedPages(section).map((p) => ({
    path: `/${p.section}/${p.slug}`,
    changefreq: p.changeFreq,
    priority: p.sitemapPriority,
    lastmod: p.updatedAt || p.publishedAt || undefined,
    images: section === "templates" ? (locale: string) => templateImages(p.slug, locale).map((i) => i.src) : undefined,
  }));
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// One <url> per locale, each carrying the full hreflang alternate set.
function renderEntry(entry: Entry): string {
  const alternates = [
    ...routing.locales.map(
      (l) =>
        `      <xhtml:link rel="alternate" hreflang="${l}" href="${esc(`${SITE_URL}/${l}${entry.path}`)}"/>`,
    ),
    `      <xhtml:link rel="alternate" hreflang="x-default" href="${esc(`${SITE_URL}/${routing.defaultLocale}${entry.path}`)}"/>`,
  ].join("\n");

  return routing.locales
    .map((locale) => {
      const loc = esc(`${SITE_URL}/${locale}${entry.path}`);
      const lastmod = entry.lastmod ? `\n      <lastmod>${entry.lastmod}</lastmod>` : "";
      return (
        `  <url>\n` +
        `      <loc>${loc}</loc>${lastmod}\n` +
        `      <changefreq>${entry.changefreq}</changefreq>\n` +
        `      <priority>${entry.priority}</priority>\n` +
        `${alternates}\n` +
        (entry.images?.(locale) ?? []).map((src) => `      <image:image><image:loc>${esc(`${SITE_URL}${src}`)}</image:loc></image:image>\n`).join("") +
        `  </url>`
      );
    })
    .join("\n");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const sid = parseInt(id, 10);
  const entries = sid === 0 ? coreEntries() : sectionEntries(sid - 1);

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    entries.map(renderEntry).join("\n") +
    `\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
