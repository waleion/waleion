"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { useMediaQuery } from "@/hooks/use-media-query";

export function useLenis({ enabled = true }: { enabled?: boolean } = {}) {
  const smoothWheel = useMediaQuery("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");

  useEffect(() => {
    if (!enabled || !smoothWheel) return;

    let active = true;
    let controller: Lenis | undefined;
    const page = window as Window & { __lenis?: Lenis };

    // The first wheel event can scroll natively while the enhancement loads.
    const start = () => {
      void import("lenis").then(({ default: ScrollController }) => {
        if (!active) return;
        controller = new ScrollController({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.5,
          autoResize: true,
          autoRaf: true,
        });
        page.__lenis = controller;
      }).catch(() => { /* Native scrolling remains available if the optional chunk fails. */ });
    };
    window.addEventListener("wheel", start, { once: true, passive: true });

    return () => {
      window.removeEventListener("wheel", start);
      active = false;
      controller?.destroy();
      if (page.__lenis === controller) delete page.__lenis;
    };
  }, [enabled, smoothWheel]);
}
