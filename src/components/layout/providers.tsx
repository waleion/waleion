"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CookieConsent } from "@/components/privacy/cookie-consent";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <SmoothScroll>
      <CookieConsent>{children}</CookieConsent>
    </SmoothScroll>
  );
}
