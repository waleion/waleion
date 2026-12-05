import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/constants/seo";
import { isPreview } from "@/lib/seo/metadata";
import { indexablePaths } from "@/lib/seo/public-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return isPreview ? [] : indexablePaths.map(path => ({ url: absoluteUrl(path) }));
}
