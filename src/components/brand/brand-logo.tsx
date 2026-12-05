import { PreparedImage } from "@/components/media/prepared-image";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

/** The surrounding home link supplies the accessible name. */
export function BrandSignature({
  eager = false,
  className,
}: { eager?: boolean; className?: string }) {
  return (
    <PreparedImage
      src="/brand/logos/waleion-inline-ink.svg"
      width={508}
      height={106}
      alt=""
      loading={eager ? "eager" : "lazy"}
      sizes="(min-width: 640px) 152px, 136px"
      className={cn("h-auto w-[8.5rem] dark:invert sm:w-[9.5rem]", className)}
    />
  );
}

type BrandLogoProps = {
  className?: string;
  size?: number;
  alt?: string;
  ivory?: boolean;
};

export function BrandLogo({ className, size = 32, alt = SITE.name, ivory }: BrandLogoProps) {
  return (
    <PreparedImage
      src={ivory ? "/brand/logos/waleion-glyph-ivory.svg" : SITE.logo}
      alt={alt}
      width={size}
      height={Math.round(size * 510 / 620)}
      className={cn("object-contain", className)}
    />
  );
}
