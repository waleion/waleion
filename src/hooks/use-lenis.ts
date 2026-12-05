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

    // Touch scrolling is native. Only load the wheel controller on compatible devices.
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

    return () => {
      active = false;
      controller?.destroy();
      if (page.__lenis === controller) delete page.__lenis;
    };
  }, [enabled, smoothWheel]);
}
