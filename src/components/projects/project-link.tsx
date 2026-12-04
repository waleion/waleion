"use client";

import type { ComponentProps } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import { getPreparedImage, projectHeroSizes } from "@/lib/prepared-images";

type ProjectLinkProps = ComponentProps<typeof Link> & { cover?: string };

export function ProjectLink({ cover, ...props }: ProjectLinkProps) {
  function warmCover() {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const image = cover && getPreparedImage(cover);
    if (!image || connection?.saveData) return;
    preload(image.src, {
      as: "image",
      imageSrcSet: image.srcSet,
      imageSizes: projectHeroSizes,
      fetchPriority: "low",
    });
  }

  return <Link {...props} onPointerEnter={warmCover} onFocus={warmCover} />;
}
