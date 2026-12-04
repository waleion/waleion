import { PreparedImage } from "@/components/media/prepared-image";
import styles from "./browser-frame.module.css";

type BrowserFrameProps = {
  src: string;
  url?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
};

export function BrowserFrame({
  src,
  url,
  alt,
  priority,
  sizes = "(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 600px) 46vw, 92vw",
}: BrowserFrameProps) {
  return (
    <div className={styles.window}>
      <div className={styles.toolbar} aria-hidden="true">
        <span className={styles.controls}><i /><i /><i /></span>
        {url && <span className={styles.address}>{new URL(url).hostname.replace(/^www\./, "")}</span>}
      </div>
      <div className={styles.screen}>
        <PreparedImage src={src} alt={alt} fill fit="contain" priority={priority} sizes={sizes} />
      </div>
    </div>
  );
}
