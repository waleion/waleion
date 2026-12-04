import manifest from "@/data/prepared-images.json";

type ImageAsset = {
  width: number;
  height: number;
  src: string;
  srcSet: string;
  preview?: string;
};

const assets: Record<string, ImageAsset | undefined> = manifest;

export function getPreparedImage(src: string) {
  return assets[src];
}

export const projectHeroSizes =
  "(min-width: 80rem) 33.75rem, (min-width: 48rem) calc(50vw - 6.25rem), 90vw";
