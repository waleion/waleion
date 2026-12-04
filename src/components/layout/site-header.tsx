"use client";

import { useState, useSyncExternalStore } from "react";
import { BrandSignature } from "@/components/brand/brand-logo";
import { usePathname } from "next/navigation";
import { SITE } from "@/constants/site";
import { MAIN_NAV } from "@/constants/navigation";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { NavBookCallCta } from "@/components/navigation/nav-book-call-cta";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { useHeaderScroll } from "@/hooks/use-header-scroll";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  className?: string;
};

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/**
 * Site header — transparent on the hero, solid after scroll.
 */
export function SiteHeader({ className }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const activeHref = MAIN_NAV.find(({ href }) =>
    href.startsWith("/#")
      ? pathname === "/" && href.slice(1) === hash
      : pathname === href || pathname.startsWith(`${href}/`)
  )?.href;
  const { scrolled, prefersReducedMotion } = useHeaderScroll({
    pathname,
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 isolate",
        className
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 bg-[var(--hero-bg)] dark:bg-[#12100e]",
          prefersReducedMotion ? "transition-none" : "transition-opacity duration-300 ease-out",
          scrolled || pathname === "/brand" ? "opacity-100" : "opacity-0"
        )}
      />
      <Container
        size="wide"
        className="relative z-10 flex h-[var(--header-height)] items-center gap-3 md:gap-4 lg:gap-8"
      >
        <SmoothAnchor
          href="/"
          onNavigate={() => setMobileMenuOpen(false)}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          aria-label={`${SITE.name} home`}
          title={`${SITE.name} home`}
        >
          <BrandSignature eager className="w-[7.75rem] sm:w-[8.5rem]" />
        </SmoothAnchor>

        <nav
          className="hidden flex-1 justify-center md:flex"
          aria-label="Main site navigation"
        >
          <ul className="flex items-center gap-6 lg:gap-8">
            {MAIN_NAV.map((item) => {
              const active = item.href === activeHref;

              return (
                <li key={item.href}>
                  <SmoothAnchor
                    href={item.href}
                    title={item.description}
                    className={cn(
                      "block py-1 text-[1rem] font-medium tracking-[0.02em] transition-colors duration-200",
                      "text-neutral-500 hover:text-neutral-950",
                      active && "text-neutral-950"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </SmoothAnchor>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <NavBookCallCta className="hidden md:inline-flex" />
          <MobileNav activeHref={activeHref} open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
        </div>
      </Container>
    </header>
  );
}
