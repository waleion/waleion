"use client";

import type { ReactNode } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useLenis } from "@/hooks/use-lenis";

type SmoothScrollProps = {
  children: ReactNode;
};

/**
 * Lenis smooth-scroll shell. Respects prefers-reduced-motion via useLenis.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const segment = useSelectedLayoutSegment();
  useLenis({ enabled: segment !== "projects" });
  return <>{children}</>;
}
