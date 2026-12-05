"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CookieConsent } from "@/components/privacy/cookie-consent";

type ProvidersProps = {
  children: ReactNode;
  publicPaths: string[];
};

export function Providers({ children, publicPaths }: ProvidersProps) {
  return (
    <SmoothScroll>
      <CookieConsent publicPaths={publicPaths}>{children}</CookieConsent>
    </SmoothScroll>
  );
}
