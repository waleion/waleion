"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { PreparedImage } from "@/components/media/prepared-image";
import type { ProjectScreen } from "@/data/projects";
import styles from "./product-screen-collage.module.css";

type ProductScreenCollageProps = {
  name: string;
  brand: string;
  screens: ProjectScreen[];
  activeIndex: number;
  preview: string;
};

function Screen({ screen }: { screen: ProjectScreen }) {
  return (
    <Image
      src={screen.image}
      alt=""
      width={390}
      height={844}
      loading="eager"
      unoptimized
      className={styles.screen}
    />
  );
}

function ScrollingBackdrop({ screens, activeIndex }: { screens: ProjectScreen[]; activeIndex: number }) {
  const cards = Array.from({ length: 6 }, (_, offset) =>
    screens[(activeIndex + 1 + offset) % screens.length]
  );
  const sides = [
    [cards.slice(0, 2), cards.slice(2, 3)],
    [cards.slice(3, 4), cards.slice(4)],
  ];
  return (
    <div className={styles.backdrop} aria-hidden="true">
      {sides.map((side, sideIndex) => (
        <div key={sideIndex} className={styles.side}>
          {side.map((column, columnIndex) => (
            <div key={columnIndex} className={styles.track} data-count={column.length}>
              {[0, 1, 2].map((copy) => (
                <div className={styles.sequence} key={copy}>
                  {column.map((screen, index) => (
                    <Screen key={index} screen={screen} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function ProductScreenCollage({ name, brand, screens, activeIndex, preview }: ProductScreenCollageProps) {
  const active = screens[activeIndex];
  const container = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!container.current || !("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "900px 0px" });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearby || !artwork.current) return;
    let mounted = true;
    const images = Array.from(artwork.current.querySelectorAll("img"));
    // Reveal the moving tracks and the foreground phone in the same paint.
    Promise.all(images.map(image => image.decode())).then(
      () => { if (mounted) setReady(true); },
      () => { /* Keep the project preview if any screen cannot be decoded. */ }
    );
    return () => { mounted = false; };
  }, [nearby]);

  return (
    <div
      ref={container}
      role="img"
      aria-label={`${name} mobile screens featuring ${active.description}`}
      className={styles.collage}
      style={{ "--brand-color": brand } as CSSProperties}
    >
      {!ready && (
        <PreparedImage
          src={preview}
          alt=""
          fill
          fit="contain"
          sizes="(min-width: 80rem) 680px, (min-width: 64rem) 55vw, 95vw"
          className={styles.preview}
        />
      )}
      {nearby && (
        <div ref={artwork} className={styles.artwork} data-ready={ready}>
          <ScrollingBackdrop screens={screens} activeIndex={activeIndex} />
          <div className={styles.handset} aria-hidden="true">
            <Image
              src="/images/projects/mobile/handset.webp"
              alt=""
              width={960}
              height={960}
              loading="eager"
              unoptimized
              className={styles.hand}
            />
            <div className={styles.display}>
              <Screen screen={active} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
