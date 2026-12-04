import type { MetadataRoute } from "next";
import { absoluteUrl, PAGE_SEO, type PageSeo } from "@/constants/seo";
import { isPreview } from "@/lib/seo/metadata";
import { caseStudies } from "@/data/work";
import { shippedProjects } from "@/data/projects";
import { solutionGridItems } from "@/data/solutions-grid";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];
  const pages: PageSeo[] = Object.values(PAGE_SEO);
  const paths = [
    ...pages.filter(page => !page.noIndex).map(page => page.path),
    ...solutionGridItems.map(item => `/services/${item.slug}`),
    ...shippedProjects.map(project => `/projects/${project.slug}`),
    ...caseStudies.map(study => study.href),
  ];
  return paths.map(path => ({ url: absoluteUrl(path) }));
}
