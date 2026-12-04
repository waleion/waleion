import type { ReactNode } from "react";
import Image from "next/image";
import { Download, CircleX } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createPageMetadata, webPageJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constants/seo";
import { Palette } from "./palette";
import styles from "./brand.module.css";

const page = PAGE_SEO.brand;
export const metadata = createPageMetadata(page);

const formats = [
  { id: "glyph", title: "Glyph", guidance: "Use the W on app icons, avatars and other small surfaces.", width: 620, height: 510 },
  { id: "inline", title: "Inline logo", guidance: "Use the horizontal signature in navigation bars, slide headers and partner lists.", width: 508, height: 106 },
  { id: "stacked", title: "Stacked logo", guidance: "Center the signature on square covers, packaging and title cards.", width: 368, height: 259 },
] as const;

const treatments = [
  { color: "ink", label: "Ink on ivory", surface: "#FAF0E2" },
  { color: "graphite", label: "Graphite on white", surface: "#FFFFFF" },
  { color: "ivory", label: "Ivory on ink", surface: "#161616" },
  { color: "white", label: "White on graphite", surface: "#62666D" },
] as const;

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

const misuse = [
  { label: "Added effects", className: styles.shadow },
  { label: "Stretched proportions", className: styles.stretch },
  { label: "Mirrored lettering", className: styles.mirror },
  { label: "Rotated artwork", className: styles.rotate },
];

function LogoSheet({ format }: { format: (typeof formats)[number] }) {
  return (
    <Section title={format.title} description={format.guidance}>
      <ul className={styles.grid}>
        {treatments.map(({ color, label, surface }) => {
          const file = `/brand/logos/waleion-${format.id}-${color}.svg`;
          return (
            <li key={color}>
              <a href={file} download className={styles.asset} aria-label={`Download ${format.title}, ${label}, as SVG`}>
                <div className={styles.tile} style={{ backgroundColor: surface }}>
                  <Image unoptimized src={file} width={format.width} height={format.height} alt="" className={styles[format.id]} />
                </div>
                <span className={styles.caption}>{label}<Download size={15} aria-hidden /></span>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export default function BrandPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={webPageJsonLd({ ...page, type: "CollectionPage" })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Brand assets", path: page.path }])} />

      <header className={styles.hero}>
        <h1>Waleion Brand Assets</h1>
        <p>The logos, colors and type that identify Waleion, with artwork ready for your next publication or product.</p>
      </header>

      <div className={styles.content}>
        <section className={styles.identity} aria-labelledby="brand-mark-title">
          <h2 id="brand-mark-title"><strong>The Waleion mark</strong> brings design and engineering together in a single W.</h2>
          <Image className={styles.identityMark} src="/brand/logos/waleion-glyph-ink.svg" unoptimized width={620} height={510} alt="Waleion’s interwoven W" />
          <div className={styles.identityCopy}>
            <p>The outer strokes curve inward, then taper to the two sharp points that give the W its shape.</p>
            <p>At the center, the strokes cross to form a slender loop. The space inside it keeps the letter distinct, even at the size of an app icon.</p>
          </div>
        </section>

        {formats.map(format => <LogoSheet key={format.id} format={format} />)}

        <Section title="Things to avoid" description="Keep the edges sharp, the baseline level and the original proportions intact.">
          <ul className={styles.grid}>
            {misuse.map(example => (
              <li key={example.label}>
                <div className={styles.tile}>
                  <Image unoptimized src="/brand/logos/waleion-inline-ink.svg" width={508} height={106} alt="" className={`${styles.inline} ${example.className}`} />
                </div>
                <p className={styles.avoidCaption}><CircleX size={16} aria-hidden />{example.label}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Application examples">
          <div className={styles.applications}>
            <figure className={styles.slide}>
              <Image unoptimized src="/brand/logos/waleion-inline-ivory.svg" width={508} height={106} alt="Waleion" />
              <p>Product design<br />&amp; engineering</p>
              <figcaption>Presentation cover</figcaption>
            </figure>
            <figure>
              <Image src="/brand/studio-objects.webp" unoptimized width={1200} height={800} alt="Waleion’s glyph on an ivory tumbler and its stacked signature on a linen notebook" />
              <figcaption>Studio stationery</figcaption>
            </figure>
            <figure>
              <Image src="/brand/studio-sign.webp" unoptimized width={1200} height={800} alt="A metallic Waleion signature mounted on a charcoal exterior wall" />
              <figcaption>Exterior signage</figcaption>
            </figure>
          </div>
        </Section>

        <Section title="Color palette" description="Select a swatch to copy its hex value.">
          <Palette />
        </Section>

        <Section title="Typography">
          {["Geist", "Geist Mono"].map((family, index) => (
            <div key={family} className={styles.typeRow} data-mono={index === 1}>
              <div>
                <p className={styles.typeRole}>{index === 0 ? "Headings and body copy" : "Technical labels and values"}</p>
                <h3>{family}</h3>
                <p className={styles.alphabet}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
              </div>
              <ul className={styles.weights}>
                {["Regular", "Medium", "Semibold", "Bold"].map((weight, i) => (
                  <li key={weight}>
                    <span style={{ fontWeight: 400 + i * 100 }} aria-hidden>Aa</span>
                    <div>{weight}<small>{400 + i * 100}</small></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}
