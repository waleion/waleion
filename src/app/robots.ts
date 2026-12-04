import { isPreview } from "@/lib/seo/metadata";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/constants/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/dashboard/",
          "/private/",
        ],
      },
    ],
    sitemap: isPreview ? undefined : `${absoluteUrl()}/sitemap.xml`,
  };
}
