"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV } from "@/constants/navigation";
import { NavBookCallCta } from "@/components/navigation/nav-book-call-cta";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { cn } from "@/lib/utils";

/**
 * Mobile navigation drawer — keyboard accessible, animated open/close.
 */
export function MobileNav({ activeHref, open, onOpenChange }: {
  activeHref?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelId = useId();

  useEffect(() => {
    onOpenChange(false);
    setExpanded(null);
  }, [pathname, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full text-foreground",
          "transition-colors hover:bg-foreground/5 dark:hover:bg-white/8",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => onOpenChange(!open)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <div
        hidden={!open}
        inert={!open}
        aria-hidden
        className="mobile-nav-surface fixed inset-0 top-[var(--header-height)] z-40 bg-[var(--hero-bg)]/70 backdrop-blur-sm dark:bg-black/50"
        onClick={() => onOpenChange(false)}
      />
      <nav
        hidden={!open}
        inert={!open}
        id={panelId}
        aria-label="Mobile"
        className={cn(
          "mobile-nav-panel mobile-nav-surface",
          "fixed z-50 overflow-y-auto overscroll-contain rounded-3xl",
          "border border-black/[0.06] bg-[var(--hero-bg)] px-4 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.08)]",
          "dark:border-white/10 dark:bg-[#12100e]"
        )}
      >
        <ul className="flex flex-col gap-0.5">
          {MAIN_NAV.map((item) => {
            const hasChildren = !!item.children?.length;
            const isExpanded = expanded === item.label;

            if (!hasChildren) {
              return (
                <li key={item.href}>
                  <SmoothAnchor
                    href={item.href}
                    title={item.description}
                    className={cn(
                      "block rounded-2xl px-3.5 py-3.5 text-[1rem] font-medium tracking-tight text-foreground",
                      "hover:bg-foreground/[0.04] dark:hover:bg-white/[0.06]",
                      item.href === activeHref &&
                        "bg-foreground/[0.05] dark:bg-white/[0.07]"
                    )}
                    aria-current={
                      item.href === activeHref ? "page" : undefined
                    }
                    onNavigate={() => onOpenChange(false)}
                  >
                    {item.label}
                  </SmoothAnchor>
                </li>
              );
            }

            return (
              <li key={item.href} className="rounded-2xl">
                <button
                  type="button"
                  className="flex min-h-11 w-full items-center justify-between rounded-2xl px-3.5 py-3.5 text-left text-[1rem] font-medium tracking-tight text-foreground hover:bg-foreground/[0.04] dark:hover:bg-white/[0.06]"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpanded((v) =>
                      v === item.label ? null : item.label
                    )
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-4 opacity-60 transition-transform duration-300",
                      isExpanded && "rotate-180"
                    )}
                  />
                </button>
                <ul hidden={!isExpanded} className="mobile-nav-surface overflow-hidden pl-2">
                  {item.children!.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="block rounded-xl px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => onOpenChange(false)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <NavBookCallCta
          fullWidth
          className="mt-5"
          onNavigate={() => onOpenChange(false)}
        />
      </nav>
    </div>
  );
}
