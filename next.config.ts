import { SITE } from "./src/constants/site";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  reactStrictMode: true,
  env: { NEXT_PUBLIC_ANALYTICS_PREVIEW: process.env.SEO_PREVIEW === "true" ? "true" : "false" },
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    // Responsive raster artwork is pre-encoded by images:prepare.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    const preview = process.env.SEO_PREVIEW === "true" || phase === PHASE_DEVELOPMENT_SERVER;
    return [
      {
        source: "/:path*",
        ...(preview ? {} : { missing: [{ type: "host" as const, value: new URL(SITE.url).hostname.replaceAll(".", "\\.") }] }),
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/images/prepared/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/projects/mobile/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.waleion\\.com" }],
        destination: `${SITE.url}/:path*`,
        permanent: true,
      },
      {
        source: "/capabilities",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/expertise",
        destination: "/#services",
        permanent: true,
      },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/achievements", destination: "/#achievements", permanent: true },
      {
        source: "/projects",
        destination: "/work",
        permanent: true,
      },
    ];
  },
});

export default nextConfig;
