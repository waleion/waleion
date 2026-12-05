"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = { children: ReactNode; className?: string; id?: string };

let observer: IntersectionObserver | undefined;

function RevealBlock({ stagger = false, ...props }: RevealProps & { stagger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer?.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -5%" });
    observer.observe(node);
    return () => observer?.unobserve(node);
  }, []);
  return <div ref={ref} data-reveal={stagger ? "group" : "block"} {...props} />;
}

export function FadeUp(props: RevealProps) {
  return <RevealBlock {...props} />;
}

export const Reveal = FadeUp;

export function Stagger(props: RevealProps) {
  return <RevealBlock stagger {...props} />;
}

export function StaggerItem(props: RevealProps) {
  return <div data-reveal-item="" {...props} />;
}
