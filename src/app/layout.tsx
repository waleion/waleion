import type { Metadata, Viewport } from "next";
import { defaultMetadata } from "@/lib/seo";
import { siteGraphJsonLd, serializeJsonLd } from "@/lib/seo";
import { Providers } from "@/components/layout/providers";
import { SiteShell } from "@/components/layout/site-shell";
import { SiteFooter } from "@/components/layout/site-footer";
import { publicPaths } from "@/lib/seo/public-routes";
import "./globals.css";

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="light"
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteGraphJsonLd()),
          }}
        />
      </head>
      <body className="min-h-dvh bg-[var(--hero-bg)] font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Providers publicPaths={publicPaths}>
          <SiteShell footer={<SiteFooter />}>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
