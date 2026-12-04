"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./growth-chart.module.css";

type GrowthChartProps = {
  color: string;
  label: string;
  value: string;
  story: string;
  className?: string;
};

const LINE =
  "M0 78 C 28 78, 36 62, 58 58 C 86 52, 96 84, 124 70 C 148 58, 164 28, 196 34 C 228 40, 236 18, 268 22 C 292 24, 304 12, 320 8";
const AREA = `${LINE} L 320 110 L 0 110 Z`;

/** Keep chart stroke readable on the dark panel when brand is near-black. */
function chartAccent(hex: string) {
  const raw = hex.replace("#", "");
  if (raw.length !== 6) return hex;
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.28 ? "#5eead4" : hex;
}

export function GrowthChart({
  color,
  label,
  value,
  story,
  className,
}: GrowthChartProps) {
  const accent = chartAccent(color);
  const gradientId = useId();
  const plot = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState<boolean>();

  useEffect(() => {
    if (!plot.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) setInView(false);
        else if (entry.intersectionRatio >= 0.3) setInView(true);
      }
    }, { threshold: [0, 0.3], rootMargin: "-64px 0px 0px" });

    observer.observe(plot.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={cn("overflow-hidden rounded-[28px] p-6 md:p-10", className)}
      style={{
        background: `radial-gradient(ellipse 70% 80% at 85% 50%, ${accent}40, transparent 62%), #111`,
      }}
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/70">
            Growth
          </span>
          <h2 className="mt-4 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold tracking-tight text-white">
            It’s compounding.
          </h2>
          <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-white/60">
            {story}
          </p>
        </div>

        <div
          className="rounded-[22px] border border-white/10 bg-black/40 p-5 shadow-[0_0_48px_color-mix(in_srgb,var(--glow)_35%,transparent)]"
          style={{ ["--glow" as string]: accent }}
        >
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-1 text-[11px] text-white/55">
              Monthly
              <span aria-hidden className="text-[9px]">
                ▾
              </span>
            </span>
          </div>

          <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-white/45">
            {label}
          </p>
          <p className="mt-1 flex items-center gap-2 text-[2.4rem] font-semibold tracking-tight text-white">
            {value}
            <span
              aria-hidden
              className="mb-1 inline-block border-x-[5px] border-b-[8px] border-x-transparent"
              style={{ borderBottomColor: accent }}
            />
          </p>

          <svg
            ref={plot}
            data-in-view={inView}
            viewBox="0 0 320 110"
            className={cn("mt-4 h-[88px] w-full overflow-visible", styles.plot)}
            aria-hidden
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <g>
              <path d={AREA} fill={`url(#${gradientId})`} />
              <path
                d={LINE}
                fill="none"
                stroke={accent}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="320" cy="8" r="4" fill={accent} />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
