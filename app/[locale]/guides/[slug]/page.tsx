import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getPublishedPages, getPageBySlug } from "@/lib/content/pages";
import { pagesContent } from "@/lib/content/text";
import { buildContentMetadata, getRelatedLinks } from "@/lib/content/meta";
import { ContentHeader } from "@/components/content/ContentHeader";
import { ContentArticle } from "@/components/content/ContentArticle";
import { SheetCheck } from "@/components/content/widgets/SheetCheck";
import { BriefBuilder } from "@/components/content/widgets/BriefBuilder";
import { EInvoicingCheck } from "@/components/content/widgets/EInvoicingCheck";
import { ErpQuoteCheck } from "@/components/content/widgets/ErpQuoteCheck";
import { SiteFooter } from "@/components/sections/SiteFooter";

const SECTION = "guides" as const;

// Interactive tools shown under a guide's sections (client components).
function guideWidget(slug: string, locale: string) {
  if (slug === "turn-excel-spreadsheet-into-web-app") return <SheetCheck locale={locale} />;
  if (slug === "erp-cost-for-small-business") return <ErpQuoteCheck locale={locale} />;
  if (slug === "scope-system-to-replace-spreadsheets") return <BriefBuilder locale={locale} />;
  if (slug === "e-invoicing-2027") return <EInvoicingCheck locale={locale} />;
  return undefined;
}
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPages(SECTION).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildContentMetadata({ section: SECTION, slug, locale });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = getPageBySlug(SECTION, slug);
  if (!page || page.status !== "published") notFound();
  const content = pagesContent[locale]?.[SECTION]?.[slug];
  if (!content) notFound();
  const related = await getRelatedLinks({ section: SECTION, slug, locale });
  return (
    <>
      <ContentHeader />
      <ContentArticle section={SECTION} slug={slug} schemaType={page.schema} datePublished={page.publishedAt} dateModified={page.updatedAt || page.publishedAt} related={related} intro={content.intro} sections={content.sections} faq={content.faq} widget={guideWidget(slug, locale)} />
      <SiteFooter />
    </>
  );
}
