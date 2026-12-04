"use client";

import { useLayoutEffect } from "react";
import { LEGACY_HOME_SECTION_IDS, scrollToId } from "@/constants/homepage";

/** Runs with the homepage content, so the fragment target is already mounted. */
export function HashScroll() {
  useLayoutEffect(() => {
    function normalizeHomeFragment() {
      if (window.location.hash !== "#home") return;
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      scrollToId("home");
    }

    function alignToFragment() {
      const id = window.location.hash.slice(1);
      if (id === "home") normalizeHomeFragment();
      else if (id) scrollToId(LEGACY_HOME_SECTION_IDS[id] ?? id, "auto");
    }

    const frame = requestAnimationFrame(alignToFragment);
    window.addEventListener("popstate", alignToFragment);
    window.addEventListener("hashchange", normalizeHomeFragment);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", alignToFragment);
      window.removeEventListener("hashchange", normalizeHomeFragment);
    };
  }, []);

  return null;
}
