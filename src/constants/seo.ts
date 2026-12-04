import { SITE } from "@/constants/site";

/** Strip trailing slash except for the origin root. */
export function absoluteUrl(path = "/"): string {
  const base = SITE.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return base;
  return `${base}${normalized.replace(/\/$/, "")}`;
}

export const SCHEMA_IDS = {
  organization: `${absoluteUrl()}/#organization`,
  website: `${absoluteUrl()}/#website`,
  logo: `${absoluteUrl()}/#logo`,
} as const;

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  image?: string;
};

/**
 * Page-specific titles and descriptions.
 * Titles are absolute (not passed through the layout template).
 */
export const PAGE_SEO = {
  home: {
    title: "Waleion - Building Software That Moves Business Forward",
    description: SITE.description,
    path: "/",
  },
  work: {
    title: "Selected Work | Waleion",
    description: "Explore Waleion’s software portfolio, from storefronts for refurbished appliances and sarees to a coding mentor and tools for franchise teams.",
    path: "/work",
  },
  brand: {
    title: "Waleion Brand Assets | Logos, Colors & Typography",
    description: "Explore the Waleion logo, color palette, and typography. Download individual SVG logos and find guidelines for using the brand in print and digital products.",
    path: "/brand",
    image: "/brand/social-preview.png",
  },
  contact: {
    title: "Contact Waleion | Start a Software Project",
    description:
      "Share a short brief to start a software or digital product project with Waleion. We typically reply within one business day.",
    path: "/contact",
  },
  thankYou: {
    title: "Thank you | Waleion",
    description: "Your message was sent successfully. We will be in touch soon.",
    path: "/thank-you",
    noIndex: true,
  },
  meetingFeedback: {
    title: "Meeting feedback | Waleion",
    description: "Thank you for meeting with Waleion. Rate our conversation and share a note with the studio.",
    path: "/meeting-thank-you",
    noIndex: true,
  },
  industries: {
    title: "Software by Industry | Waleion",
    description:
      "Waleion builds custom software and digital products for startups, healthcare, finance, education, retail, manufacturing, logistics, and enterprise teams.",
    path: "/industries",
  },
  getStarted: {
    title: "How to Start a Software Project | Waleion",
    description:
      "Three clear steps from the first conversation to a live product — discovery, design and engineering, then launch and support.",
    path: "/get-started",
  },
  privacy: {
    title: "Privacy Notice | Waleion",
    description:
      "Learn how Waleion handles project enquiries, remembers cookie preferences, and responds to requests to access, correct, or delete personal information.",
    path: "/privacy",
  },
  dataRights: {
    title: "Data rights request | Waleion",
    description:
      "Submit an access, correction, erasure, consent-withdrawal, or grievance request relating to personal data collected through the Waleion website.",
    path: "/privacy/data-rights",
  },
  terms: {
    title: "Terms of Use | Waleion",
    description:
      "Terms governing use of the Waleion website, inquiries, intellectual property, and limitations of liability.",
    path: "/terms",
  },
} as const satisfies Record<string, PageSeo>;
