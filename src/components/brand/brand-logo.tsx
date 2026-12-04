import Image from "next/image";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

/** The surrounding home link supplies the accessible name. */
export function BrandSignature({
  eager = false,
  className,
}: { eager?: boolean; className?: string }) {
  return (
    <Image
      unoptimized
      src="/brand/logos/waleion-inline-ink.svg"
      width={508}
      height={106}
      alt=""
      loading={eager ? "eager" : "lazy"}
      className={cn("h-auto w-[8.5rem] dark:invert sm:w-[9.5rem]", className)}
    />
  );
}

/** Custom navbar lettering. The surrounding link names the brand for screen readers. */
export function NavbarSignature() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="310"
      height="55"
      viewBox="0 0 310 55"
      className="block h-auto w-[7.75rem] text-[#161616] dark:text-white sm:w-[8.5rem]"
    >
      <image href={SITE.logo} width="66" height="55" className="dark:invert" />
      <g fill="currentColor" transform="translate(78 12.5)">
        {/* W */}
        <path d="M0 0h5c2 0 3 1 3.7 3.3l5 17.4c.4 1.3 1.6 1.3 2 0L21.5 0h6l5.9 20.7c.4 1.3 1.6 1.3 2 0l5-17.4C41 1 42 0 44 0h5l-7.2 24c-1.3 4.4-3.9 6.2-7.6 6.2s-6.2-1.9-7.4-6.1l-2.5-8.8-2.5 8.8c-1.2 4.2-3.7 6.1-7.4 6.1s-6.3-1.8-7.6-6.2Z" />
        {/* A */}
        <path d="m47 30 11.6-23C61 2.3 64.3 0 68.8 0c4.6 0 7.9 2.3 10.3 7L91 30h-6.1c-1.7 0-2.8-.7-3.6-2.3L79 23H63.7l2.2-4.5c.7-1.4 1.6-2 3.1-2h6.8l-4-8c-.7-1.3-1.6-1.9-2.9-1.9s-2.2.6-2.9 1.9l-9.5 19.2c-.8 1.6-1.9 2.3-3.7 2.3Z" />
        {/* L */}
        <path d="M93 0h4c2.1 0 3.3 1.2 3.3 3.4v14.9c0 3.4 1.4 4.8 4.9 4.8h11.7c2.2 0 3.4 1.2 3.4 3.4V30h-16.1C96.8 30 93 26.1 93 18.9Z" />
        {/* E */}
        <path d="M123 0h26v3.5c0 2.1-1.2 3.3-3.3 3.3H123Zm0 12h23v3.2c0 1.9-1.2 3.1-3.2 3.1h-12.5v2c0 2 1 2.9 3.1 2.9h12.4c2.2 0 3.4 1.1 3.4 3.3V30h-16.5c-6.3 0-9.7-3.3-9.7-9.4Z" />
        {/* I */}
        <path d="M153 0h4c2.1 0 3.3 1.2 3.3 3.4V30h-4c-2.1 0-3.3-1.2-3.3-3.4Z" />
        {/* O */}
        <path fillRule="evenodd" d="M174.7 0h9.6C191.1 0 195 4 195 10.7v8.6c0 6.7-3.9 10.7-10.7 10.7h-9.6c-6.8 0-10.7-4-10.7-10.7v-8.6C164 4 167.9 0 174.7 0Zm.7 6.8c-2.9 0-4.1 1.4-4.1 4.3v7.8c0 2.9 1.2 4.3 4.1 4.3h8.2c2.9 0 4.1-1.4 4.1-4.3v-7.8c0-2.9-1.2-4.3-4.1-4.3Z" />
        {/* N */}
        <path d="M199 30V7.4c0-4.6 2.6-7.4 6.8-7.4 3.4 0 5.5 1.5 7.8 5.1l11.1 17.2V0h4c2.1 0 3.2 1.2 3.2 3.4v19.2c0 4.6-2.6 7.4-6.8 7.4-3.4 0-5.5-1.5-7.8-5.1l-11.1-17.2V30Z" />
      </g>
    </svg>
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
    <Image
      unoptimized
      src={ivory ? "/brand/logos/waleion-glyph-ivory.svg" : SITE.logo}
      alt={alt}
      width={size}
      height={Math.round(size * 510 / 620)}
      className={cn("object-contain", className)}
    />
  );
}
