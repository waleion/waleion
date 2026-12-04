"use client";

import { useLayoutEffect } from "react";
import { LEGACY_HOME_SECTION_IDS, scrollToId } from "@/constants/homepage";

/** Runs with the homepage content, so the fragment target is already mounted. */
export function HashScroll() {
  useLayoutEffect(() => {
    function alignToFragment() {
      const id = window.location.hash.slice(1);
      if (id) scrollToId(LEGACY_HOME_SECTION_IDS[id] ?? id, id === "home" ? "smooth" : "auto");
    }

    const frame = requestAnimationFrame(alignToFragment);
    window.addEventListener("popstate", alignToFragment);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", alignToFragment);
    };
  }, []);

  return null;
}
