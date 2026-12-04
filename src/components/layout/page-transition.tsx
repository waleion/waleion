"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useEffect, type ReactNode } from "react";
import { resetPageScroll } from "@/lib/scroll-reset";

export function PageTransition({ children, isProject }: { children: ReactNode; isProject: boolean }) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    if (window.location.hash) return;
    resetPageScroll();
  }, [pathname]);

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
  }, [pathname, isProject]);

  return <div className="w-full">{children}</div>;
}
