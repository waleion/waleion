import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { brandAssets, brandPath, type BrandAsset } from "@/data/brand";
import { PAGE_SEO } from "@/constants/seo";
import { createPageMetadata } from "@/lib/seo";
import { Artwork } from "./artwork";
import { CopyColor } from "./palette";
import styles from "./brand.module.css";

export type PreviewProps = { params: Promise<{ slug: string }> };

export async function readAsset({ params }: PreviewProps) {
  const { slug } = await params;
  const asset = brandAssets.find(item => item.slug === slug);
  if (!asset) notFound();
  return asset;
}

export function previewSeo(asset: BrandAsset) {
  return {
    title: `${asset.title}${asset.kind === "color" ? " color swatch" : ""} | Waleion Brand`,
    description: asset.description,
    path: brandPath(asset.slug),
    image: PAGE_SEO.brand.image,
  };
}

export async function previewMetadata(props: PreviewProps) {
  return createPageMetadata(previewSeo(await readAsset(props)));
}

export function AssetPreview({ asset, close }: { asset: BrandAsset; close?: ReactNode }) {
  return (
    <article className={styles.viewer}>
      <header className={styles.viewerBar}>
        {close ?? <Link className={styles.back} href={`/brand#${asset.slug}`}><ArrowLeft size={18} aria-hidden />Brand assets</Link>}
        <h1 id="preview-title" className={asset.kind === "application" ? "sr-only" : styles.viewerTitle}>{asset.title}</h1>
      </header>
      <div className={styles.stage}>
        <div className={styles.sheet} data-kind={asset.kind}>
          <Artwork asset={asset} large />
        </div>
      </div>
      {asset.kind === "color" && <div className={styles.viewerHex}><code>{asset.hex}</code><CopyColor hex={asset.hex} /></div>}
      <p className={asset.kind === "application" ? "sr-only" : styles.viewerNote}>{asset.description}</p>
    </article>
  );
}
