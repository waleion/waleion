import type { CSSProperties } from "react";
import Image from "next/image";
import { getPreparedImage } from "@/lib/prepared-images";

type PreparedImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  draggable?: boolean;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  fit?: "cover" | "contain";
};

export function PreparedImage({ src, alt, sizes, width, height, fill, priority, className, style, draggable, loading, fit = "cover" }: PreparedImageProps) {
  const asset = getPreparedImage(src);
  if (!asset) {
    return <Image {...{ src, alt, sizes, width, height, fill, priority, className, style, draggable, loading }} />;
  }

  const { preview } = asset;
  return (
    // The browser chooses among pre-encoded, content-hashed files on its first HTML parse.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      draggable={draggable}
      width={width ?? asset.width}
      height={height ?? asset.height}
      className={className}
      style={{
        ...(fill && { position: "absolute", inset: 0, width: "100%", height: "100%" }),
        ...(preview && {
          backgroundImage: `url("${preview}")`,
          backgroundSize: fit,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }),
        ...style,
      }}
      loading={priority ? "eager" : loading ?? "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      sizes={sizes ?? (width ? `${width}px` : "100vw")}
      srcSet={asset.srcSet}
      src={asset.src}
    />
  );
}
