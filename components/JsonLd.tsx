import {
  SITE_URL,
  SITE_NAME,
  LEGAL_NAME,
  CONTACT_EMAIL,
  FOUNDING_DATE,
  SOCIAL_LINKS,
  OFFERS,
  TEAM,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/lib/seo/site";

// Real people behind the brand → Person nodes for the Organization graph. Helps
// search/AI engines tie "PRIONATION", "PRIORITY FOUNDATION", and the founders
// into one entity. Sourced from lib/seo/site.ts (no fabricated data).
const PEOPLE = TEAM.map((p) => ({
  "@type": "Person",
  name: p.name,
  jobTitle: p.jobTitle,
  url: p.linkedin,
  sameAs: [p.linkedin],
}));

// Server components that emit site-wide JSON-LD structured data for search + AI
// engines. Rendered once in the root layout. Page-level schemas (Article,
// FAQPage, BreadcrumbList) live with their own sections/components.

function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        // The brand as people write it without the domain (articles, profiles).
        alternateName: "PRIONATION",
        legalName: LEGAL_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        // What the guides and the work cover, so answer engines can tie the
        // brand to the questions owners ask (only topics the site writes about).
        knowsAbout: [
          "Custom software for small and medium-sized businesses",
          "Replacing spreadsheets with web applications",
          "Custom ERP and operations systems",
          "Business dashboards and internal tools",
          "Point of sale and stock software for cafés, bakeries and restaurants",
          "Delivery and transport management software",
        ],
        description:
          "Operations systems, dashboards and apps that replace spreadsheets for owner-led businesses in France, Australia and Southeast Asia.",
        email: CONTACT_EMAIL,
        foundingDate: FOUNDING_DATE,
        founder: PEOPLE.filter((_, i) => TEAM[i].isFounder),
        employee: PEOPLE,
        sameAs: SOCIAL_LINKS,
      }}
    />
  );
}

export function ServiceSchema() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        // Service (not LocalBusiness/ProfessionalService): the firm is remote-
        // first with no physical storefront, so the local-business address /
        // telephone fields don't apply. Contact + brand identity live on the
        // Organization schema above.
        "@type": "Service",
        serviceType: "Custom operations software",
        name: "Operations systems, dashboards and apps",
        url: SITE_URL,
        image: `${SITE_URL}/og.png`,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: ["France", "Australia", "Southeast Asia"],
        description:
          "We build the operations system, dashboard and app a team uses every day. It starts with a 2-week Blueprint Sprint: a blueprint, a roadmap and a working demo.",
        offers: OFFERS.map((o) => ({
          "@type": "Offer",
          name: o.name,
          description: o.description,
          // Only the Blueprint Sprint has a public price; the other two are
          // quoted after the demo, so they carry no price at all.
          ...("price" in o ? { price: o.price, priceCurrency: "EUR" } : {}),
        })),
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: ["en", "fr", "id"],
        publisher: { "@id": ORGANIZATION_ID },
        isAccessibleForFree: true,
      }}
    />
  );
}
