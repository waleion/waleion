import { PAGE_SEO, type PageSeo } from "@/constants/seo";
import { caseStudies } from "@/data/work";
import { shippedProjects } from "@/data/projects";
import { solutionGridItems } from "@/data/solutions-grid";
import { brandAssets, brandPath } from "@/data/brand";

const pages: PageSeo[] = Object.values(PAGE_SEO);
export const indexablePaths = [
  ...pages.filter(page => !page.noIndex).map(page => page.path),
  ...brandAssets.map(asset => brandPath(asset.slug)),
  ...solutionGridItems.map(item => `/services/${item.slug}`),
  ...shippedProjects.map(project => `/projects/${project.slug}`),
  ...caseStudies.map(study => study.href),
];
export const publicPaths = [...indexablePaths, ...pages.filter(page => page.noIndex).map(page => page.path)];
