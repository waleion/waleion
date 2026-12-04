"use client";

import Link from "next/link";
import { scrollToId } from "@/constants/homepage";

type SmoothAnchorProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
  onNavigate?: () => void;
};

export function SmoothAnchor({
  href,
  className,
  children,
  title,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
  onNavigate,
}: SmoothAnchorProps) {
  return (
    <Link
      href={href}
      scroll={false}
      onNavigate={(event) => {
        onNavigate?.();
        if (!href.startsWith("/#") || window.location.pathname !== "/") return;

        event.preventDefault();
        if (window.location.hash !== href.slice(1)) {
          const oldURL = window.location.href;
          window.history.pushState(null, "", href);
          window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: window.location.href }));
        }
        // Let a mobile menu release its scroll lock before moving the page.
        requestAnimationFrame(() => scrollToId(href.slice(2)));
      }}
      className={className}
      title={title}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
    >
      {children}
    </Link>
  );
}
