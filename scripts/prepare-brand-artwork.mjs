// Build every signature from the two approved vector masters.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const brand = "public/brand";
const master = async file => readFile(`${brand}/logos/waleion-${file}.svg`, "utf8");
const glyphSource = await master("glyph-ink");
const wordSource = await master("nav-wordmark");

function outlines(source) {
  const paths = source.match(/<path\b[^>]*\/>/g);
  if (!paths?.length) throw new Error("Expected outlined SVG artwork");
  return paths.join("\n");
}

const glyph = outlines(glyphSource);
const word = outlines(wordSource);
const group = (shape, x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
const svg = (w, h, title, art) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>${title}</title>${art}</svg>\n`;

const formats = {
  glyph: { w: 620, h: 510, art: glyph },
  inline: { w: 508, h: 106, art: group(glyph, 2, 0, 0.20) + group(word, 145, 17, 1) },
  stacked: { w: 368, h: 259, art: group(glyph, 89, 0, 0.30) + group(word, 2, 178, 1) },
};
const palette = { ink: "#161616", graphite: "#62666D", ivory: "#FAF0E2", white: "#FFFFFF" };
for (const [format, { w, h, art }] of Object.entries(formats)) {
  for (const [color, fill] of Object.entries(palette)) {
    if (format === "glyph" && color === "ink") continue;
    const drawing = svg(w, h, `Waleion ${format} logo in ${color}`, `<g fill="${fill}">${art}</g>`);
    await writeFile(`${brand}/logos/waleion-${format}-${color}.svg`, drawing);
  }
}

const coverTagline = "Building software that moves business forward";
const coverCenter = 600;
const signatureScale = 1.62;
const signatureLeft = coverCenter - formats.inline.w * signatureScale / 2;
const coverFont = await readFile(`${brand}/fonts/geist.woff2`, "base64");
const cover = svg(1200, 800, `Waleion — ${coverTagline}`, `
  <style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${coverFont}) format('woff2');font-weight:100 900}</style>
  <rect width="1200" height="800" fill="${palette.ink}"/>
  <g fill="${palette.ivory}">${group(formats.inline.art, signatureLeft, 281, signatureScale)}</g>
  <text x="${coverCenter}" y="509" text-anchor="middle" fill="${palette.ivory}" font-family="Geist,Helvetica,Arial,sans-serif" font-size="37" font-weight="500" letter-spacing="-.6">${coverTagline}</text>`);
await writeFile(`${brand}/presentation-cover.svg`, cover);

const construction = `<defs><pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#757168" stroke-opacity=".24"/></pattern></defs>
<g transform="translate(-80 -155) rotate(-9 800 270)">
  <rect width="2000" height="900" fill="url(#grid)"/>
  <g fill="none" stroke="#524D45" stroke-width="2">${group(glyph, 35, 90, 1.02)}</g>
  <g fill="none" stroke="#524D45" stroke-width=".65">${group(word, 680, 210, 3.2)}</g>
  <g fill="none" stroke="#877b69" stroke-width="1"><circle cx="346" cy="262" r="178"/><circle cx="346" cy="262" r="218"/><path d="M-10 90H1900M-10 608H1900M-10 481H1900M35 20V720M666 20V720M14 55L450 720M659 55L228 720"/></g>
</g>`;
await writeFile(`${brand}/construction.svg`, svg(1600, 560, "Waleion logo construction drawing", construction));
await writeFile("public/images/logo.svg", wordSource);
const preview = svg(1200, 630, "Waleion brand assets", `<rect width="1200" height="630" fill="#FAF0E2"/><g fill="#161616">${group(formats.inline.art, 294, 173, 1.205)}</g><text x="600" y="397" text-anchor="middle" font-size="58" font-family="Helvetica,sans-serif" fill="#161616">Brand assets</text>`);
await sharp(Buffer.from(preview)).png().toFile(`${brand}/social-preview.png`);

await sharp(Buffer.from(await master("inline-ink")), { density: 144 }).resize(396).png().toFile(`${brand}/logos/waleion-email-ink.png`);
