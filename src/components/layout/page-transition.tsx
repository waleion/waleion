"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useEffect, type ReactNode } from "react";
import { resetPageScroll } from "@/lib/scroll-reset";

export function PageTransition({ children, isProject }: { children: ReactNode; isProject: boolean }) {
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

  useEffect(() => {
    if (isProject || window.location.hash) return;

    const resetIfUnanchored = () => {
      if (!window.location.hash) resetPageScroll();
    };
    const raf = requestAnimationFrame(resetIfUnanchored);
    const timers = [40, 160].map((ms) => window.setTimeout(resetIfUnanchored, ms));

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
    };
  }, [scrollPage, isProject]);

  return <div className="w-full">{children}</div>;
}
