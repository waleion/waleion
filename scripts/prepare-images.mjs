// The generated files are checked in. Run with Node 22.18+ after changing source artwork.
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { shippedProjects } from "../src/data/projects.ts";

const output = "public/images/prepared";
const manifest = {};
await mkdir(output, { recursive: true });

async function prepare(src, widths, { thumbnail = true, input = "public" + src } = {}) {
  const original = await readFile(input);
  const { width, height } = await sharp(original).metadata();
  const variants = [];
  for (const size of new Set(widths.map(size => Math.min(width, size)))) {
    const bytes = await sharp(original).resize({ width: size }).webp({ quality: 84 }).toBuffer();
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
for (const src of artwork) await prepare(src, [320, 640, 960, 1536]);
for (const file of await readdir("public/images/solutions")) {
  if (!file.endsWith(".jpg")) continue;
  const widths = file.endsWith("-2.jpg") ? [160, 320, 736] : [160, 320];
  await prepare("/images/solutions/" + file, widths);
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

await writeFile("src/data/prepared-images.json", JSON.stringify(manifest, null, 2) + "\n");
