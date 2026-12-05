// Run with Node 22.18+ from the project root after changing the Waleion artwork.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { solutionGridItems } from "../src/data/solutions-grid.ts";
import { shippedProjects } from "../src/data/projects.ts";

const art = "public/brand/logos/";
const glyph = await readFile(art + "waleion-glyph-ink.svg", "utf8");
const inline = await readFile(art + "waleion-inline-ink.svg");
const mark = glyph.slice(glyph.indexOf("<g "), glyph.lastIndexOf("</svg>"));
await mkdir("public/icons", { recursive: true });
await mkdir("public/og", { recursive: true });

function icon(maskable = false, adaptive = false) {
  const frame = maskable ? '<rect width="768" height="768" fill="#faf0e2"/>' : "";
  const theme = adaptive ? '<style>@media(prefers-color-scheme:dark){g[fill]{fill:#faf0e2}}</style>' : "";
  const scale = maskable ? 0.72 : 1;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 768 768"><title>Waleion</title>${theme}${frame}<g transform="translate(${384 - 310 * scale} ${384 - 255 * scale}) scale(${scale})">${mark}</g></svg>`);
}

await writeFile("public/favicon.svg", icon(false, true));
const master = icon();
const raster = (size, asset = master) => sharp(asset, { density: 192 }).resize(size, size).png().toBuffer();
for (const [size, path] of [[16, "public/icons/waleion-16.png"], [32, "public/favicon.png"], [48, "public/icons/waleion-48.png"], [96, "public/icons/waleion-96.png"], [192, "src/app/icon.png"], [512, "public/icons/waleion-512.png"]]) {
  await writeFile(path, await raster(size));
}
await writeFile("public/images/logo.png", await raster(512));
await writeFile("public/icons/waleion-maskable.png", await raster(512, icon(true)));
await writeFile("src/app/apple-icon.png", await raster(180, icon(true)));

// ICO directory entries point to PNG frames. Browsers can select the exact tab size.
const sizes = [16, 32, 48];
const directory = Buffer.alloc(6 + sizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
const frames = [];
for (const [i, size] of sizes.entries()) {
  const bytes = await raster(size);
  const pos = 6 + i * 16;
  directory[pos] = size;
  directory[pos + 1] = size;
  directory.writeUInt16LE(1, pos + 4);
  directory.writeUInt16LE(32, pos + 6);
  directory.writeUInt32LE(bytes.length, pos + 8);
  directory.writeUInt32LE(offset, pos + 12);
  offset += bytes.length;
  frames.push(bytes);
}
await writeFile("src/app/favicon.ico", Buffer.concat([directory, ...frames]));

const wordmark = await sharp(inline).resize(222).png().toBuffer();
const fontfile = "public/brand/fonts/geist.woff2";
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
async function lettering(text, size, weight, width, color) {
  return sharp({ text: {
    text: `<span foreground="${color}">${escape(text)}</span>`, font: `Geist ${weight} ${size}`,
    fontfile, width, dpi: 72, rgba: true,
  } }).png().toBuffer();
}

async function shareCard(file, title, subtitle, image, fit = "cover") {
  const type = await lettering(title, 64, "Semi-Bold", 650, "#161616");
  const { height } = await sharp(type).metadata();
  const sub = await lettering(subtitle, 26, "Regular", 580, "#55534e");
  const inset = image
    ? await sharp("public" + image).resize(368, 430, { fit, position: "centre", background: "#ebe3d6" }).png().toBuffer()
    : await sharp(master).resize(340).png().toBuffer();
  const bg = Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#faf7f0"/><rect x="770" y="0" width="430" height="630" fill="#ebe3d6"/><path d="M60 544H706" stroke="#d3cabe"/></svg>');
  await sharp(bg).composite([
    { input: wordmark, left: 60, top: 57 },
    { input: type, left: 60, top: 202 },
    { input: sub, left: 60, top: 202 + height + 28 },
    { input: inset, left: image ? 801 : 815, top: image ? 100 : 145 },
  ]).png({ palette: true, quality: 94 }).toFile("public/og/" + file + ".png");
}
await shareCard("default", "Software design and development", "For startups and B2B teams worldwide.");
for (const item of solutionGridItems) {
  await shareCard(item.slug, item.title, "Design and engineering services", item.images[1], "contain");
}
for (const project of shippedProjects) {
  await shareCard(project.slug, project.name, project.galleryCaption, project.cover);
}
