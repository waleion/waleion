import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/constants/seo";
import { isPreview } from "@/lib/seo/metadata";
import { indexablePaths } from "@/lib/seo/public-routes";
import { solutionGridItems } from "@/data/solutions-grid";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) return [];
  const imagesByPage = new Map<string, string[]>();
  imagesByPage.set("/", solutionGridItems.flatMap(item => item.images));
  for (const item of solutionGridItems) {
    imagesByPage.set(`/services/${item.slug}`, [item.images[1]]);
  }
  return indexablePaths.map(path => ({
    url: absoluteUrl(path),
    images: imagesByPage.get(path)?.map(absoluteUrl),
  }));
}
