// Prepare responsive artwork and its matching manifest before Next builds or starts development.
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { shippedProjects } from "../src/data/projects.ts";

import { solutionGridItems } from "../src/data/solutions-grid.ts";

const output = "public/images/prepared";
const manifest = {};
await mkdir(output, { recursive: true });

async function prepare(src, widths, { thumbnail = true, quality = 84, lossless = false, input = "public" + src } = {}) {
  const original = await readFile(input);
  const { width, height } = await sharp(original).metadata();
  const variants = [];
  for (const size of new Set(widths.map(size => Math.min(width, size)))) {
    const bytes = await sharp(original).resize({ width: size }).webp({ quality, lossless, effort: 6 }).toBuffer();
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
    const file = path.parse(src).name + "-" + size + "-" + hash + ".webp";
    await writeFile(path.join(output, file), bytes);
    variants.push({ width: size, src: "/images/prepared/" + file });
  }
  const entry = {
    width,
    height,
    src: variants.at(-1).src,
    srcSet: variants.map(image => image.src + " " + image.width + "w").join(", "),
  };
  if (thumbnail) {
    const tiny = await sharp(original).resize({ width: 48 }).webp({ quality: 40 }).toBuffer();
    entry.preview = "data:image/webp;base64," + tiny.toString("base64");
  }
  manifest[src] = entry;
}

const artwork = new Set();
for (const project of shippedProjects) {
  artwork.add(project.cover);
  artwork.add(project.screenshot);
  if (project.showcaseImage) artwork.add(project.showcaseImage.src);
}
for (const src of artwork) {
  const isHeroScreenshot = src === shippedProjects[0].screenshot;
  await prepare(src, [160, 240, 360, 400, 512, 640, 768, 960, 1200, 1536], { quality: isHeroScreenshot ? 70 : 76 });
}
await prepare("/images/projects/zentra-cover.png", [320, 480, 640, 960, 1200], { quality: 78 });
for (const { images } of solutionGridItems) {
  for (const [index, src] of images.entries()) {
    const widths = index === 0 ? [80, 128, 192, 256, 384] : [80, 128, 192, 256, 384, 640, 960, 1200];
    await prepare(src, widths, { quality: 82 });
    const entry = manifest[src];
    if (entry.width > widths.at(-1)) entry.srcSet += `, ${src} ${entry.width}w`;
    entry.src = src;
  }
}
for (const file of await readdir("public/images/reviews")) {
  if (file.endsWith(".png")) await prepare("/images/reviews/" + file, [40, 80, 120]);
}
for (const file of await readdir("public/images/projects/brands")) {
  if (file.endsWith(".png")) await prepare("/images/projects/brands/" + file, [128, 384], { thumbnail: false });
}
await prepare("/images/logo.png", [48, 96, 144], { thumbnail: false });
for (const file of ["about.png", "about2.png"]) {
  await prepare("/images/" + file, [640, 1280, 1920], { input: "src/assets/" + file });
}

for (const file of await readdir("public/brand/logos")) {
  if (file.endsWith(".svg")) {
    await prepare("/brand/logos/" + file, [40, 80, 144, 288, 480, 620], { thumbnail: false, lossless: true });
  }
}
for (const file of ["presentation-cover.svg", "studio-objects.webp", "studio-sign.webp", "canvas-tote.webp"]) {
  await prepare("/brand/" + file, [320, 640, 960, 1200], { quality: 82, thumbnail: false });
}
await sharp("public/brand/construction.svg").webp({ lossless: true }).toFile("public/brand/construction.webp");

// Dev and production builds may run together. Publish a complete manifest only when it changes.
const manifestPath = "src/data/prepared-images.json";
const content = JSON.stringify(manifest, null, 2) + "\n";
const previous = await readFile(manifestPath, "utf8").catch(error => {
  if (error.code !== "ENOENT") throw error;
  return null;
});
if (content !== previous) {
  const temporaryPath = manifestPath + "." + process.pid + ".tmp";
  await writeFile(temporaryPath, content);
  await rename(temporaryPath, manifestPath);
}
