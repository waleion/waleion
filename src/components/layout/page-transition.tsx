"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, type ReactNode } from "react";
import { resetPageScroll } from "@/lib/scroll-reset";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Opening a brand preview keeps the gallery at the selected card.
  const scrollPage = pathname.startsWith("/brand/") ? "/brand" : pathname;

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    if (window.location.hash) return;
    resetPageScroll();
  }, [scrollPage]);

  return <div className="w-full">{children}</div>;
}
