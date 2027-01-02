import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { BookPage } from "@/components/book/BookPage";
import { ContentHeader } from "@/components/content/ContentHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SITE_URL, SITE_NAME, serpTitle } from "@/lib/seo/site";

const PATH = "/book";

const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  fr: "fr_FR",
  id: "id_ID",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Book" });
  const canonical = `${SITE_URL}/${locale}${PATH}`;
  const title = t("meta_title");
  const description = t("meta_desc");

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
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale] ?? "en_US",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <ContentHeader />
      <main className="relative px-page-x pt-24 sm:pt-[130px] pb-14 sm:pb-[120px]">
        <BookPage />
      </main>
      <SiteFooter />
    </>
  );
}
