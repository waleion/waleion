export const logoFormats = [
  { id: "glyph", title: "Glyph", guidance: "Use the W on app icons, avatars and other small surfaces.", width: 620, height: 510 },
  { id: "inline", title: "Inline logo", guidance: "Use the horizontal signature in navigation bars, slide headers and partner lists.", width: 508, height: 106 },
  { id: "stacked", title: "Stacked logo", guidance: "Center the signature on square covers, packaging and title cards.", width: 368, height: 259 },
] as const;

export const colors = [
  { name: "Ink", hex: "#161616", use: "The dark neutral used for Waleion lettering, body text and marks on light surfaces." },
  { name: "Ivory", hex: "#FAF0E2", use: "The warm neutral used for Waleion backgrounds and reversed marks on ink." },
  { name: "Graphite", hex: "#62666D", use: "The mid-tone gray used for secondary text and white Waleion marks." },
  { name: "White", hex: "#FFFFFF", use: "The lightest Waleion neutral provides a clear surface for graphite lettering." },
] as const;

const treatments = [
  { ink: colors[0], ground: colors[1] },
  { ink: colors[2], ground: colors[3] },
  { ink: colors[1], ground: colors[0] },
  { ink: colors[3], ground: colors[2] },
];

export const logoAssets = logoFormats.flatMap(format => treatments.map(({ ink, ground }) => {
  const label = `${ink.name} on ${ground.name.toLowerCase()}`;
  return {
    kind: "logo" as const,
    format,
    slug: `${format.id}-${ink.name.toLowerCase()}-on-${ground.name.toLowerCase()}`,
    title: `${format.title} · ${label}`,
    label,
    surface: ground.hex,
    src: `/brand/logos/waleion-${format.id}-${ink.name.toLowerCase()}.svg`,
    description: `Waleion’s ${format.title.toLowerCase()} in ${label.toLowerCase()}. ${format.guidance}`,
  };
}));

export const usageAssets = [
  { effect: "shadow", slug: "avoid-added-effects", title: "Added effects", description: "A shadow blurs the edges of the Waleion inline logo. Keep the original mark flat so its outline stays clear." },
  { effect: "stretch", slug: "avoid-stretched-proportions", title: "Stretched proportions", description: "Compressing the Waleion signature flattens the letterforms. Scale the entire logo proportionally to preserve its shape." },
  { effect: "mirror", slug: "avoid-mirrored-lettering", title: "Mirrored lettering", description: "Mirroring reverses the Waleion wordmark. Keep the lettering in its original reading direction." },
  { effect: "rotate", slug: "avoid-rotated-artwork", title: "Rotated artwork", description: "Tilting the Waleion logo shifts its baseline. Keep the signature level in print and digital layouts." },
].map(asset => ({ ...asset, kind: "usage" as const, src: "/brand/logos/waleion-inline-ink.svg" }));

export const applications = [
  { slug: "presentation-cover", title: "Presentation cover", src: "/brand/presentation-cover.svg", description: "The Waleion logo centered in ivory on ink above the tagline “Building software that moves business forward”." },
  { slug: "studio-stationery", title: "Studio stationery", src: "/brand/studio-objects.webp", description: "Waleion’s glyph on an ivory tumbler and its stacked signature on a linen notebook." },
  { slug: "exterior-signage", title: "Exterior signage", src: "/brand/studio-sign.webp", description: "A metallic Waleion signature mounted on a charcoal exterior wall." },
  { slug: "canvas-tote", title: "Canvas tote", src: "/brand/canvas-tote.webp", description: "The Waleion glyph screen-printed in black on an ivory canvas tote bag." },
].map(asset => ({ ...asset, kind: "application" as const }));

export const swatches = colors.map(color => ({
  kind: "color" as const,
  title: color.name,
  hex: color.hex,
  slug: `color-${color.name.toLowerCase()}`,
  description: `${color.name} (${color.hex}). ${color.use}`,
}));

export const typefaces = [
  { slug: "geist", title: "Geist", role: "Headings and body copy", description: "Waleion uses Geist for headings and body copy. The specimen shows its letterforms, numerals and four weights from Regular to Bold." },
  { slug: "geist-mono", title: "Geist Mono", role: "Technical labels and values", description: "Waleion uses Geist Mono for technical labels and values. Its fixed-width letters and numerals keep columns of data aligned." },
].map(asset => ({ ...asset, kind: "type" as const }));

export const brandAssets = [...logoAssets, ...usageAssets, ...applications, ...swatches, ...typefaces];
export type BrandAsset = (typeof brandAssets)[number];
export const brandPath = (slug: string) => `/brand/${slug}`;
