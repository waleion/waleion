import { SITE } from "./site";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export const MAIN_NAV: NavItem[] = [
  {
    label: "Our Services",
    href: "/#services",
    description: "Custom SaaS, AI products, and software development services",
  },
  {
    label: "Work",
    href: "/work",
    description: "Selected software projects and case studies",
  },
  {
    label: "Achievements",
    href: "/#achievements",
    description: "Experience, client partnerships, and measurable results",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Contact Waleion to start a project or ask a question",
  },
];

export const CTA_NAV: NavLink = {
  label: "Book a Call",
  href: "https://cal.com/waleion-njtagu/waleion",
  description: "Schedule a free discovery call with Waleion",
};

export const FOOTER_NAV = {
  company: [
    { label: "Our Services", href: "/#services" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "LinkedIn", href: SITE.linkedin },
    { label: "Email", href: `mailto:${SITE.email}` },
    { label: "Instagram", href: SITE.instagram },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
