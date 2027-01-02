import { bookHref } from "@/lib/content/next-step";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getPublishedPages, type PageMeta, type PageSection } from "@/lib/content/pages";
import { GUIDE_CLUSTERS, HUBS, TEMPLATE_CLUSTERS, UI, hubLocale, type HubCluster } from "@/lib/content/hubs";
import { SITE_URL } from "@/lib/seo/site";

const ALL_SECTIONS: PageSection[] = ["systems", "templates", "guides", "showcases", "frameworks", "intelligence"];

// Card text comes from the page's own locale text (Pages.<section>.<slug>), so
// /fr/guides lists French titles and summaries, not the English manifest.
function useCardText(section: PageSection) {
  const t = useTranslations("Pages");
  return (slug: string) => ({
    title: t(`${section}.${slug}.seoTitle`).split("·")[0].trim(),
    description: t(`${section}.${slug}.metaDescription`),
    badge: t(`${section}.${slug}.badge`),
  });
}

function FeaturedCard({ page, section }: { page: PageMeta; section: PageSection }) {
  const ui = UI[hubLocale(useLocale())];
  const card = useCardText(section)(page.slug);
  return (
    <Link
      href={`/${section}/${page.slug}`}
      className="group bg-card border border-line-soft rounded-[24px] p-4 sm:p-7 md:p-10 flex flex-col gap-4 transition-colors duration-fast hover:bg-card-soft hover:border-soft hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
    >
      <span className="font-pixel text-[8px] tracking-[0.14em] uppercase text-accent">
        {card.badge}
      </span>
      <h2 className="font-sans font-extrabold text-white text-[16px] sm:text-[clamp(20px,2.6vw,32px)] leading-[1.1] tracking-[-0.02em] group-hover:text-accent transition-colors">
        {card.title}
      </h2>
      <p className="text-soft text-[14px] sm:text-[15px] leading-[1.7] max-w-[65ch]">{card.description}</p>
      <span className="flex items-center gap-2 text-accent font-sans font-semibold text-[14px] mt-1">
        {ui.readArticle} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

function PostCard({ page, section, headingLevel = "h3" }: { page: PageMeta; section: PageSection; headingLevel?: "h2" | "h3" }) {
  const ui = UI[hubLocale(useLocale())];
  const card = useCardText(section)(page.slug);
  const Heading = headingLevel;
  return (
    <Link
      href={`/${section}/${page.slug}`}
      className="group bg-card border border-line-soft rounded-[20px] p-3 sm:p-6 flex flex-col gap-2 sm:gap-4 transition-colors duration-fast hover:bg-card-soft hover:border-soft hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
    >
      <span className="font-pixel text-[8px] tracking-[0.14em] uppercase text-accent">{card.badge}</span>
      <Heading className="font-sans font-bold text-white text-[14px] sm:text-[17px] md:text-[18px] leading-snug tracking-[-0.015em] group-hover:text-accent transition-colors">
        {card.title}
      </Heading>
      <p className="text-soft text-[13px] leading-[1.65] flex-1">{card.description}</p>
      <span className="flex items-center gap-2 text-accent font-sans font-semibold text-[13px] mt-auto">
        {ui.read} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

const GRID = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5";
const EYEBROW = "font-pixel text-[9px] tracking-[0.18em] text-muted uppercase mb-5";

// /guides and /templates: one <h2> per topic (see GUIDE_CLUSTERS and
// TEMPLATE_CLUSTERS), each with its pages as cards. Topic groups give the hub keyword-bearing headings and give
// every guide a link from a page about its own topic.
function Clusters({ pages, section, clusters }: { pages: PageMeta[]; section: PageSection; clusters: HubCluster[] }) {
  const loc = hubLocale(useLocale());
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const placed = new Set<string>();
  const groups = clusters.map((c) => {
    const items = c.slugs.map((s) => bySlug.get(s)).filter((p): p is PageMeta => Boolean(p));
    items.forEach((p) => placed.add(p.slug));
    return { id: c.id, title: c.title[loc], blurb: c.blurb[loc], items };
  }).filter((g) => g.items.length > 0);
  const rest = pages.filter((p) => !placed.has(p.slug));
  if (rest.length > 0) groups.push({ id: "more", title: UI[loc].otherGuides, blurb: "", items: rest });

  return (
    <div className="flex flex-col gap-10 sm:gap-16 mb-12 sm:mb-16">
      {/* Long hub: one tap to the right group. */}
      <nav aria-label={UI[loc].onThisPage} className="flex flex-wrap gap-2 -mb-2 sm:-mb-4">
        {groups.map((g) => (
          <a key={g.id} href={`#hub-${g.id}`} className="inline-flex items-center gap-1.5 h-9 px-3 sm:px-4 rounded-full border border-line-soft text-soft text-[13px] hover:text-white hover:border-soft transition-colors">
            {g.title} <span className="text-muted text-[12px]">{g.items.length}</span>
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`hub-${g.id}`}>
          <h2 id={`hub-${g.id}`} className="scroll-mt-[90px] sm:scroll-mt-[110px] font-sans font-extrabold text-white text-[16px] sm:text-[clamp(20px,2.2vw,28px)] tracking-[-0.02em] mb-1 sm:mb-2">
            {g.title}
          </h2>
          {g.blurb && <p className="text-soft text-[13px] sm:text-[15px] leading-[1.6] mb-4 sm:mb-6 max-w-[65ch]">{g.blurb}</p>}
          <div className={GRID}>
            {g.items.map((p) => (
              <PostCard key={p.slug} page={p} section={section} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function SectionIndex({
  section,
  pages,
}: {
  section: PageSection;
  pages: PageMeta[];
}) {
  const common = useTranslations("Pages.common");
  const locale = useLocale();
  const loc = hubLocale(locale);
  const ui = UI[loc];
  const hub = HUBS[loc][section];
  const [featured, ...rest] = pages;
  const otherSections = ALL_SECTIONS.filter((s) => s !== section);

  // Mirrors the visible breadcrumb below (same names, same URLs, same order).
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: hub.label, item: `${SITE_URL}/${locale}/${section}` },
    ],
  };

  return (
    <main className="relative px-page-x pt-24 sm:pt-[130px] pb-14 sm:pb-[120px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-max-w mx-auto">
        <nav className="flex items-center gap-1.5 text-[12px] text-muted mb-6 sm:mb-10 font-sans flex-wrap" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition-colors">{ui.home}</Link>
          <span aria-hidden="true" className="opacity-40">/</span>
          <span className="text-soft" aria-current="page">{hub.label}</span>
        </nav>

        <h1 className="font-sans font-extrabold text-[20px] sm:text-[clamp(32px,4.5vw,60px)] leading-[1.05] tracking-[-0.03em] text-white mb-3 sm:mb-4 max-w-[22ch]">
          {hub.h1}
        </h1>
        <p className="text-soft text-[14px] sm:text-[16px] leading-[1.7] max-w-[60ch] mb-8 sm:mb-14">
          {hub.intro}
        </p>

        {pages.length === 0 ? (
          <div className="border border-dashed border-line-soft rounded-[20px] p-12 text-center text-muted text-[14px]">
            {ui.noArticles}
          </div>
        ) : section === "guides" ? (
          <Clusters pages={pages} section={section} clusters={GUIDE_CLUSTERS} />
        ) : section === "templates" ? (
          <Clusters pages={pages} section={section} clusters={TEMPLATE_CLUSTERS} />
        ) : (
          <>
            {featured && (
              <div className="mb-8">
                <div className={EYEBROW}>{ui.featured}</div>
                <FeaturedCard page={featured} section={section} />
              </div>
            )}
            {rest.length > 0 && (
              <div className={`${GRID} mb-12 sm:mb-16`}>
                {rest.map((p) => (
                  <PostCard key={p.slug} page={p} section={section} headingLevel="h2" />
                ))}
              </div>
            )}
          </>
        )}

        {/* Other hubs */}
        <nav aria-labelledby="hub-other" className="border-t border-line-soft pt-10 sm:pt-14">
          <h2 id="hub-other" className={EYEBROW}>{ui.otherCategories}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {otherSections.map((s) => {
              const count = getPublishedPages(s).length;
              return (
                <Link
                  key={s}
                  href={`/${s}`}
                  className="group bg-card border border-line-soft rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-2 hover:bg-card-soft hover:border-soft transition-colors"
                >
                  <span className="font-sans font-semibold text-white text-[14px] group-hover:text-accent transition-colors">
                    {HUBS[loc][s].label}
                  </span>
                  <span className="font-pixel text-[8px] tracking-[0.1em] text-muted">{count}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* CTA */}
        <div className="mt-12 sm:mt-20 bg-card border border-accent/30 rounded-[24px] p-4 sm:p-8 md:p-10 text-center bg-[radial-gradient(circle_at_50%_0%,rgba(88,101,242,0.1)_0%,transparent_70%)]">
          <h2 className="font-sans font-extrabold text-white text-[16px] sm:text-[clamp(20px,2.5vw,28px)] tracking-[-0.02em] mb-3">
            {common("ctaTitle")}
          </h2>
          <p className="text-soft text-[14px] leading-[1.7] max-w-[48ch] mx-auto mb-6 sm:mb-7">
            {common("ctaBody")}
          </p>
          <Link href={bookHref("quote", "hub")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-sans font-semibold text-[14px] hover:bg-accent/90 transition-colors">
            {common("ctaButton")} <span aria-hidden="true" className="text-[12px] opacity-80">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
