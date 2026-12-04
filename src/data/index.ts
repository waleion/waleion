/**
 * Static content and structured data for pages.
 * Keep CMS-ready shapes even while content is local.
 */

export const studioPrinciples = [
  {
    id: "product-first",
    title: "Product-first engineering",
    description:
      "We ship software as products — clear systems, durable architecture, and measurable outcomes.",
  },
  {
    id: "calm-craft",
    title: "Calm craft",
    description:
      "Interfaces stay quiet. Complexity lives in the system, not the surface.",
  },
  {
    id: "continuous",
    title: "Continuous delivery",
    description:
      "From discovery to production, we keep momentum without sacrificing quality.",
  },
] as const;

export type StudioPrinciple = (typeof studioPrinciples)[number];

export { projectBrands, trustAchievements } from "./trust";
export type { ClientLogo, TrustAchievement } from "./trust";
export { solutionCategories } from "./solutions";
export type { SolutionCategory } from "./solutions";
export {
  solutionDetails,
  whoWeHelp,
  whyChooseSolutions,
  techStackGroups,
  solutionsFaqs,
  solutionsPageCopy,
} from "./solutions-page";
export type {
  SolutionDetail,
  AudienceItem,
  WhyChooseItem as SolutionsWhyChooseItem,
  TechStackGroup,
  FaqItem,
} from "./solutions-page";
export { featuredProjects, caseStudies, getCaseStudy } from "./work";
export { shippedProjects, getShippedProject } from "./projects";
export type { ShippedProject } from "./projects";
export { workShowcase } from "./work-showcase";
export type { WorkShowcaseItem } from "./work-showcase";
export type { FeaturedProject, CaseStudy } from "./work";
export {
  workCategories,
  workImpactItems,
  workCapabilities,
  workPrinciples,
  workPageCopy,
} from "./work";
export {
  industryDetails,
  industryBenefits,
  crossIndustryExpertise,
  industryStories,
  industryFaqs,
  industriesPageCopy,
} from "./industries-page";
export type {
  IndustryDetail,
  IndustryBenefit,
  IndustryFaq,
  IndustryStory,
} from "./industries-page";
export {
  aboutPageCopy,
  aboutExperiencePillars,
  aboutCapabilities,
  getAboutStats,
  aboutVerifiedProductCount,
  aboutVerifiedIndustries,
  aboutMetadataDescription,
} from "./about-page";
export type {
  ExperiencePillar,
  CapabilityItem,
  PrincipleItem,
  StatItem,
} from "./about-page";
export { whyChooseItems, whyPrinciples, whyComparison } from "./why";
export type { WhyChooseItem, WhyPrinciple, ComparisonRow } from "./why";
export { solutionGridItems } from "./solutions-grid";
export type { SolutionGridItem } from "./solutions-grid";
export { getStartedSteps } from "./get-started";
export type { GetStartedStep } from "./get-started";
export { processPhases, processHighlights } from "./process";
export type { ProcessPhase, ProcessHighlight } from "./process";
export { finalCtaSteps } from "./final-cta";
export type { NextStep } from "./final-cta";
