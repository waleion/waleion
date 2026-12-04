import { HashScroll } from "@/components/navigation/hash-scroll";
import { workShowcase } from "@/data/work-showcase";
import { projectBrands } from "@/data/trust";
import { WorkShowcase } from "@/components/sections/work-showcase";
import { Hero } from "@/components/sections/hero";
import { SolutionsGrid } from "@/components/sections/solutions-grid";
import { FeaturedWork } from "@/components/sections/featured-work";
import { WhyChoose } from "@/components/sections/why-choose";
import { Compare } from "@/components/sections/compare";
import { Achievements } from "@/components/sections/achievements";
import { FaqChat } from "@/components/sections/faq-chat";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import {
  createPageMetadata,
  faqPageJsonLd,
  serviceCatalogJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { PAGE_SEO } from "@/constants/seo";
import { homeFaqs } from "@/data/faq";
import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.home);

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.home)} />
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <HashScroll />
      <JsonLd data={serviceCatalogJsonLd()} />
      <Hero><WorkShowcase items={workShowcase} brands={projectBrands} /></Hero>
      <SolutionsGrid />
      <FeaturedWork />
      <WhyChoose />
      <Compare />
      <Achievements projects={workShowcase.slice(0, 3)} />
      <FaqChat />
      <FinalCta />
    </>
  );
}
