"use client";

import { useEffect, useRef } from "react";

/** Pointer handlers only record coordinates. A single frame writes the latest position. */
export function usePointerParallax(distanceX: number, distanceY: number, enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current;
    if (!layer || !enabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    let x = 0;
    let y = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
    };
    const paint = () => {
      frame = 0;
      layer.style.transform = `translate3d(${(x / width - 0.5) * distanceX}px, ${(y / height - 0.5) * distanceY}px, 0)`;
    };
    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
      layer.style.removeProperty("transform");
    };
  }, [distanceX, distanceY, enabled]);
  return ref;
}
