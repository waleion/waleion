import { SITE } from "@/constants/site";
import {
  SCHEMA_IDS,
  absoluteUrl,
} from "@/constants/seo";
import { solutionGridItems } from "@/data/solutions-grid";
import type { HomeFaq } from "@/data/faq";

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  const sameAs = [SITE.linkedin, SITE.instagram].filter(Boolean);

  return {
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: SITE.legalName,
    founder: { "@type": "Person", name: SITE.founderName },
    url: absoluteUrl(),
    logo: {
      "@type": "ImageObject",
      "@id": SCHEMA_IDS.logo,
      url: absoluteUrl("/icons/waleion-512.png"),
      width: 512,
      height: 512,
    },
    image: { "@id": SCHEMA_IDS.logo },
    description: SITE.description,
    email: SITE.email,
    sameAs,
    areaServed: ["India", "Worldwide"],
    slogan: "Building Software That Moves Business Forward",
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    knowsAbout: solutionGridItems.map(service => service.title),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  };
}

export function serviceJsonLd(service: { title: string; overview: string; path: string }): JsonLd {
  const url = absoluteUrl(service.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.overview,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    provider: { "@id": SCHEMA_IDS.organization },
    areaServed: ["India", "Worldwide"],
  };
}

export function serviceCatalogJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${absoluteUrl()}/#services`,
    name: "Waleion software and design services",
    itemListElement: solutionGridItems.map(item => ({
      "@type": "Offer",
      offeredBy: { "@id": SCHEMA_IDS.organization },
      itemOffered: { "@type": "Service", "@id": `${absoluteUrl("/services/" + item.slug)}#service`, name: item.title },
    })),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    name: SITE.name,
    url: absoluteUrl(),
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": SCHEMA_IDS.organization },
  };
}

export function siteGraphJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(), websiteJsonLd()],
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}): JsonLd {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.organization },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageJsonLd(faqs: HomeFaq[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
