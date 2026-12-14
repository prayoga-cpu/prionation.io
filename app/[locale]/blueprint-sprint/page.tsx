import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { BlueprintSprintPage } from "@/components/blueprint/BlueprintSprintPage";
import { SITE_URL, SITE_NAME, ORGANIZATION_ID, serpTitle } from "@/lib/seo/site";

const PATH = "/blueprint-sprint";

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
  const t = await getTranslations({ locale, namespace: "Meta" });
  const canonical = `${SITE_URL}/${locale}${PATH}`;
  const title = t("blueprintTitle");
  const description = t("blueprintDescription");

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
  const t = await getTranslations({ locale, namespace: "Meta" });

  // The one offer with a public price. Same figures as OFFERS in lib/seo/site.ts.
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Blueprint Sprint",
    description: t("blueprintDescription"),
    url: `${SITE_URL}/${locale}${PATH}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: ["France", "Australia", "Southeast Asia"],
    offers: { "@type": "Offer", name: "Blueprint Sprint", price: "300", priceCurrency: "EUR" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BlueprintSprintPage />
    </>
  );
}
