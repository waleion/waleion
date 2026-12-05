"use client";

import type { ReactNode } from "react";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteAtmosphere } from "@/components/sections/hero-atmosphere";
import { PageTransition } from "@/components/layout/page-transition";

type SiteShellProps = {
  children: ReactNode;
  footer: ReactNode;
};

/**
 * Primary site chrome on one continuous canvas.
 * Page content genies in/out; atmosphere + header stay put.
 */
export function SiteShell({ children, footer }: SiteShellProps) {
  const segment = useSelectedLayoutSegment();
  const pathname = usePathname();
  const isProject = segment === "projects";
  const isBrandPreview = segment === "brand" && pathname.startsWith("/brand/");
  const showFooter = !isBrandPreview && !isProject && pathname !== "/thank-you" && pathname !== "/meeting-thank-you" && segment !== "/_not-found";

  return (
    <div className="relative flex min-h-dvh min-w-0 flex-col overflow-x-clip bg-[var(--hero-bg)]">
      {isProject ? (
        <div aria-hidden="true" className="project-atmosphere pointer-events-none fixed inset-0" />
      ) : !isBrandPreview && (
        <>
          <SiteAtmosphere />
          <SiteHeader />
        </>
      )}
      <main id="main-content" className="relative z-[1] min-w-0 flex-1">
        <PageTransition isProject={isProject}>{children}</PageTransition>
      </main>
      {showFooter && footer}
    </div>
  );
}
