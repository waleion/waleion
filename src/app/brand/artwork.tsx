import { PreparedImage } from "@/components/media/prepared-image";
import type { BrandAsset } from "@/data/brand";
import styles from "./brand.module.css";

export function Artwork({ asset, large = false }: { asset: BrandAsset; large?: boolean }) {
  switch (asset.kind) {
    case "logo":
    case "usage": {
      const isLogo = asset.kind === "logo";
      return (
        <div className={styles.tile} style={{ backgroundColor: isLogo ? asset.surface : "#fff" }}>
          <PreparedImage sizes={large ? "(max-width: 700px) 60vw, 460px" : "(max-width: 700px) 38vw, 190px"} draggable={false} src={asset.src}
            width={isLogo ? asset.format.width : 508} height={isLogo ? asset.format.height : 106}
            alt={isLogo ? `Waleion ${asset.format.title.toLowerCase()}, ${asset.label.toLowerCase()}` : `Incorrect logo use: ${asset.title.toLowerCase()}`}
            className={isLogo ? styles[asset.format.id] : `${styles.inline} ${styles[asset.effect]}`} />
        </div>
      );
    }
    case "application":
      return <PreparedImage className={styles.photo} draggable={false} priority={large} sizes={large ? "(max-width: 1200px) 92vw, 1100px" : "(max-width: 700px) 90vw, 540px"} src={asset.src} width={1200} height={800} alt={asset.description} />;
    case "color":
      return <div className={styles.colorBlock} style={{ backgroundColor: asset.hex }} />;
    case "type":
      return (
        <div className={styles.typeRow} data-mono={asset.slug === "geist-mono"}>
          <div>
            <p className={styles.typeRole}>{asset.role}</p>
            <h3>{asset.title}</h3>
            <p className={styles.alphabet}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
          </div>
          <ul className={styles.weights}>
            {["Regular", "Medium", "Semibold", "Bold"].map((weight, index) => (
              <li key={weight}>
                <span style={{ fontWeight: 400 + index * 100 }} aria-hidden>Aa</span>
                <div>{weight}<small>{400 + index * 100}</small></div>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
