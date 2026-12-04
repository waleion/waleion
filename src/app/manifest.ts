import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: SITE.name, short_name: SITE.name, description: SITE.description,
    start_url: "/", display: "standalone", background_color: "#faf0e2", theme_color: "#faf0e2", lang: "en",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/waleion-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/waleion-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
