"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

type UseHeaderScrollOptions = {
  /** Switch to the solid header after this offset */
  threshold?: number;
  pathname?: string;
};

/**
 * True once the page has left the hero — used to switch the navbar
 * from transparent to a solid background.
 */
export function useHeaderScroll({
  threshold = 24,
  pathname,
}: UseHeaderScrollOptions = {}) {
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname, threshold]);

  return { scrolled, prefersReducedMotion };
}
