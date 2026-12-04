/**
 * Homepage visual language.
 * All post-hero sections must follow these standards.
 * Do not change the Hero to match — Hero is its own composition.
 */

export const HOMEPAGE = {
  /** Primary content width for section copy blocks */
  contentMax: "42rem",
  /** Wide layouts (grids, logo strips, card rows) */
  wideMax: "80rem",
  /** Section vertical rhythm — maps to --space-section (120–180px) */
  sectionPaddingClass: "section-space",
  /** Shared section intro pattern */
  intro: {
    label: "eyebrow",
    heading: "h2 oversized",
    paragraph: "2–3 lines max",
  },
  imagery: [
    "product dashboards",
    "browser mockups",
    "device mockups",
    "product interfaces",
    "software previews",
    "abstract product visuals",
  ],
  avoid: [
    "stock photos",
    "obvious section breaks",
    "large colored section backgrounds",
    "excessive gradients",
    "glowing card effects",
    "over-animation",
  ],
} as const;

/** Older shared links still land on the renamed homepage sections. */
export const LEGACY_HOME_SECTION_IDS: Record<string, string> = {
  expertise: "services",
  proof: "achievements",
};

/** PageSection supplies the fixed-header clearance through scroll-margin. */
export function scrollToId(id: string, behavior: ScrollBehavior = "smooth") {
  const target = document.getElementById(id.replace(/^#/, ""));
  if (!target) return;

  const lenis = (window as Window & { __lenis?: import("lenis").default }).__lenis;
  const smooth = behavior === "smooth" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate: !smooth, duration: 0.8, force: true });
  } else {
    target.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
  }
}
