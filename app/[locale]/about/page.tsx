import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ContentHeader } from "@/components/content/ContentHeader";
import { NextStepButtons } from "@/components/content/NextStepButtons";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Link } from "@/i18n/routing";
import { ABOUT } from "@/lib/content/about";
import { hubLocale } from "@/lib/content/hubs";
import { CONTACT_EMAIL, ORGANIZATION_ID, SITE_NAME, SITE_URL, TEAM, WEBSITE_ID, serpTitle } from "@/lib/seo/site";

const PATH = "/about";
const OG_LOCALE = { en: "en_US", fr: "fr_FR", id: "id_ID" } as const;
type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const loc = hubLocale(locale);
  const { title, description } = ABOUT[loc];
  const canonical = `${SITE_URL}/${loc}${PATH}`;
  return {
    title: { absolute: serpTitle(title) },
    description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en${PATH}`,
        fr: `${SITE_URL}/fr${PATH}`,
        id: `${SITE_URL}/id${PATH}`,
        "x-default": `${SITE_URL}/en${PATH}`,
      },
    },
    openGraph: { title, description, url: canonical, siteName: SITE_NAME, locale: OG_LOCALE[loc], type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

const H2 = "m-0 mb-3 sm:mb-4 font-sans font-bold text-white text-[16px] sm:text-[24px] tracking-[-0.02em] leading-[1.2]";
const LINK = "text-white font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors";

export default async function Page({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = hubLocale(locale);
  const t = ABOUT[loc];
  const url = `${SITE_URL}/${loc}${PATH}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: t.title,
      description: t.description,
      url,
      inLanguage: loc,
      isPartOf: { "@id": WEBSITE_ID },
      // The Organization node itself is on every page (components/JsonLd.tsx).
      mainEntity: { "@id": ORGANIZATION_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}/${loc}` },
        { "@type": "ListItem", position: 2, name: t.crumb, item: url },
      ],
    },
  ];

  const cards = (items: typeof t.build) => (
    <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className="group block h-full rounded-[16px] border border-line-soft bg-card p-3 sm:p-5 hover:bg-card-soft hover:border-soft transition-colors">
            <span className="block font-sans font-semibold text-white text-[14px] sm:text-[16px] group-hover:text-accent transition-colors">{x.label}</span>
            <span className="block mt-1 text-soft text-[14px] leading-[1.6]">{x.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ContentHeader />
      <main className="px-page-x pt-24 sm:pt-[130px] pb-14 sm:pb-[120px]">
        <div className="max-w-[860px] mx-auto">
          <nav className="flex items-center gap-1.5 text-[12px] text-muted mb-6 sm:mb-10 font-sans" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">{t.home}</Link>
            <span aria-hidden="true" className="opacity-40">/</span>
            <span className="text-soft" aria-current="page">{t.crumb}</span>
          </nav>
          <h1 className="m-0 font-sans font-extrabold text-[20px] sm:text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-[-0.03em] text-white">{t.h1}</h1>
          <p data-summary className="mt-3 sm:mt-5 mb-4 sm:mb-6 text-soft text-[15px] sm:text-[17px] leading-[1.7]">{t.lead}</p>
          <NextStepButtons from="about" place="top" />

          <div className="mt-8 sm:mt-14 flex flex-col gap-8 sm:gap-14">
            <section aria-labelledby="facts">
              <h2 id="facts" className={H2}>{t.factsTitle}</h2>
              <dl className="m-0 rounded-[16px] border border-line-soft bg-card px-3 sm:px-6">
                {t.facts.map(([label, value], i) => (
                  <div key={label} className={`grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-x-6 gap-y-0.5 py-2.5 sm:py-3 ${i ? "border-t border-line-soft" : ""}`}>
                    <dt className="text-muted text-[12px] sm:text-[14px]">{label}</dt>
                    <dd className="m-0 text-white text-[14px] leading-[1.6]">
                      {value === CONTACT_EMAIL ? <a href={`mailto:${value}`} className={LINK}>{value}</a> : value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="build">
              <h2 id="build" className={H2}>{t.buildTitle}</h2>
              {cards(t.build)}
            </section>

            <section aria-labelledby="proof">
              <h2 id="proof" className={H2}>{t.proofTitle}</h2>
              {cards(t.proof)}
            </section>

            <section aria-labelledby="how">
              <h2 id="how" className={H2}>{t.howTitle}</h2>
              <ol className="list-decimal m-0 pl-5 flex flex-col gap-2 text-soft text-[14px] sm:text-[16px] leading-[1.7]">
                {t.how.map((x) => <li key={x}>{x}</li>)}
              </ol>
              <p className="mt-3 mb-0 text-[14px]"><Link href="/blueprint-sprint" className={LINK}>{t.sprint} →</Link></p>
            </section>

            <section aria-labelledby="not">
              <h2 id="not" className={H2}>{t.notTitle}</h2>
              <ul className="list-disc m-0 pl-5 flex flex-col gap-2 text-soft text-[14px] sm:text-[16px] leading-[1.7]">
                {t.not.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>

            <section aria-labelledby="people">
              <h2 id="people" className={H2}>{t.peopleTitle}</h2>
              <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                {t.people.map((p) => {
                  const profile = TEAM.find((m) => m.name === p.name)?.linkedin;
                  return (
                    <li key={p.name} className="rounded-[16px] border border-line-soft bg-card p-3 sm:p-5">
                      <h3 className="m-0 font-sans font-semibold text-white text-[14px] sm:text-[16px]">
                        {profile ? <a href={profile} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-line-soft hover:text-accent transition-colors">{p.name}</a> : p.name}
                      </h3>
                      <p className="mt-0.5 mb-1 text-muted text-[12px]">{p.role}</p>
                      <p className="m-0 text-soft text-[14px] leading-[1.6]">{p.text}</p>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section aria-labelledby="check">
              <h2 id="check" className={H2}>{t.checkTitle}</h2>
              <p className="m-0 text-soft text-[14px] sm:text-[16px] leading-[1.7]">{t.check}</p>
            </section>

            <NextStepButtons from="about" place="end" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
