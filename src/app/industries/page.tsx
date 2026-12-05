import type { Metadata } from "next";
import { createPageMetadata, webPageJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  IndustriesHero,
  IndustriesCatalog,
  IndustryBenefits,
} from "@/components/sections/industries";

import { ProjectEnquiry } from "@/components/sections/project-enquiry";
import { Container } from "@/components/layout/container";
import { industryFaqs } from "@/data/industries-page";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.industries);

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.industries)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <IndustriesHero />
      <IndustriesCatalog />
      <IndustryBenefits />
      <Container size="wide" className="pb-12 md:pb-20">
        <ProjectEnquiry questions={industryFaqs.slice(0, 3).map(({ question, answer }) => [question, answer])} />
      </Container>
    </>
  );
}
