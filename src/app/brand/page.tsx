import type { ReactNode } from "react";
import { PreparedImage } from "@/components/media/prepared-image";
import Link from "next/link";
import { CircleX } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constants/seo";
import { applications, brandPath, logoAssets, logoFormats, swatches, typefaces, usageAssets, type BrandAsset } from "@/data/brand";
import { Artwork } from "./artwork";
import { CopyColor } from "./palette";
import styles from "./brand.module.css";

const page = PAGE_SEO.brand;

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <header className={styles.sectionHeading}>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </header>
      {children}
    </section>
  );
}

function Gallery({ assets, className = styles.grid }: { assets: BrandAsset[]; className?: string }) {
  return (
    <ul className={className}>
      {assets.map(asset => (
        <li key={asset.slug} className={styles.item}>
          <Link id={asset.slug} href={brandPath(asset.slug)} scroll={false} prefetch={false} className={styles.asset}
            aria-label={`View ${asset.title}${asset.kind === "color" ? " color swatch" : ""}`}>
            <Artwork asset={asset} />
            {asset.kind === "logo" && <span className={styles.caption}>{asset.label}</span>}
            {asset.kind === "usage" && <span className={styles.avoidCaption}><CircleX size={16} aria-hidden />{asset.title}</span>}
            {asset.kind === "color" && <span className={styles.colorLabel}>{asset.title}<code>{asset.hex}</code></span>}
          </Link>
          {asset.kind === "color" && <CopyColor hex={asset.hex} />}
        </li>
      ))}
    </ul>
  );
}

export default function BrandPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={webPageJsonLd({ ...page, type: "CollectionPage" })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Brand assets", path: page.path }])} />

      <header className={styles.hero}>
        <h1>Waleion Brand Assets</h1>
        <p>Explore the Waleion logo, colors and typography, and see how they work together in print, on screen and in the studio.</p>
      </header>

      <div className={styles.content}>
        <section className={styles.identity} aria-labelledby="brand-mark-title">
          <h2 id="brand-mark-title"><strong>The Waleion mark</strong> brings design and engineering together in a single W.</h2>
          <PreparedImage sizes="(max-width: 700px) 128px, 192px" className={styles.identityMark} src="/brand/logos/waleion-glyph-ink.svg" draggable={false} width={620} height={510} alt="Waleion’s interwoven W" />
          <div className={styles.identityCopy}>
            <p>The outer strokes curve inward, then taper to the two sharp points that give the W its shape.</p>
            <p>At the center, the strokes cross to form a slender loop. The space inside it keeps the letter distinct, even at the size of an app icon.</p>
          </div>
        </section>

        {logoFormats.map(format => (
          <Section key={format.id} title={format.title} description={format.guidance}>
            <Gallery assets={logoAssets.filter(asset => asset.format.id === format.id)} />
          </Section>
        ))}

        <Section title="Things to avoid" description="Keep the edges sharp, the baseline level and the original proportions intact.">
          <Gallery assets={usageAssets} />
        </Section>

        <Section title="Application examples">
          <Gallery assets={applications} className={styles.applications} />
        </Section>

        <Section title="Color palette" description="Open a swatch to inspect the color, or copy its hex value.">
          <Gallery assets={swatches} />
        </Section>

        <Section title="Typography">
          <Gallery assets={typefaces} className={styles.typeList} />
        </Section>
      </div>
    </div>
  );
}
