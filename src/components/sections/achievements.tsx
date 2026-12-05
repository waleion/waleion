"use client";

import { Check, Layers3 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import type { ReactNode } from "react";

type ProjectPreview = { id: string; image: ReactNode };
import { cn } from "@/lib/utils";

function AchievementCount({ value, active }: { value: number; active: boolean }) {
  const number = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = number.current;
    if (!node || !active) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 750);
      node.textContent = String(Math.round(value * (1 - (1 - progress) ** 2)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [active, value]);
  return (
    <>
      <span className="sr-only">{value}+</span>
      <span aria-hidden><span ref={number}>{value}</span>+</span>
    </>
  );
}

function BrandsVisual({ projects, active }: { projects: ProjectPreview[]; active: boolean }) {
  const [left, center, right] = projects;

  return (
    <div className="relative h-52 overflow-hidden rounded-[1.5rem] bg-[#f5eee4]">
      <div className="absolute -right-8 -top-10 size-40 rounded-full bg-[#e7cfb1]/70 blur-2xl transition-transform duration-700 group-hover:scale-125 group-data-[active=true]:scale-125" />
      {[left, right].map((project, index) => (
        <div
          key={project.id}
          className={cn(
            "absolute top-[18%] h-[66%] w-[42%] overflow-hidden rounded-xl border border-white/90 bg-white p-1.5 shadow-[0_12px_28px_rgba(35,35,35,0.12)] opacity-0 transition-all duration-500",
            index === 0
              ? "left-[12%] -translate-x-4 rotate-[-8deg] group-hover:-translate-x-3 group-data-[active=true]:-translate-x-3 group-hover:rotate-[-12deg] group-data-[active=true]:rotate-[-12deg] group-hover:opacity-100 group-data-[active=true]:opacity-100"
              : "right-[12%] translate-x-4 rotate-[8deg] group-hover:translate-x-3 group-data-[active=true]:translate-x-3 group-hover:rotate-[12deg] group-data-[active=true]:rotate-[12deg] group-hover:opacity-100 group-data-[active=true]:opacity-100"
          )}
        >
          {project.image}
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 z-10 h-[78%] w-[58%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-white bg-white p-1.5 shadow-[0_16px_34px_rgba(35,35,35,0.16)] transition-transform duration-500 group-hover:scale-[1.04] group-data-[active=true]:scale-[1.04]">
        {center.image}
      </div>
      <div className="absolute right-4 top-4 z-20 rounded-2xl border border-white/80 bg-white/85 px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:-rotate-3 group-data-[active=true]:-rotate-3 group-hover:scale-105 group-data-[active=true]:scale-105">
        <AchievementCount value={25} active={active} />
      </div>
    </div>
  );
}

function ExperienceVisual({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#edf1f5]">
      <div className="absolute size-40 rounded-full border border-white/90 transition-transform duration-700 group-hover:scale-110 group-data-[active=true]:scale-110" />
      <div className="absolute size-28 rounded-full border border-white/90 transition-transform duration-700 group-hover:scale-90 group-data-[active=true]:scale-90" />
      <div className="relative grid size-28 rotate-[-6deg] place-items-center rounded-[1.75rem] border border-white/90 bg-white/65 shadow-[0_18px_40px_rgba(43,58,76,0.12)] backdrop-blur-xl transition-transform duration-500 group-hover:rotate-0 group-data-[active=true]:rotate-0 group-hover:scale-105 group-data-[active=true]:scale-105">
        <span className="text-4xl font-semibold tracking-[-0.08em] text-neutral-950"><AchievementCount value={5} active={active} /></span>
        <span className="absolute -bottom-3 rounded-full border border-white/90 bg-white px-3 py-1 text-[11px] font-medium text-neutral-600 shadow-sm">years</span>
      </div>
      <span className="absolute right-[16%] top-[20%] grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 shadow-sm transition-transform duration-500 group-hover:translate-x-1 group-data-[active=true]:translate-x-1 group-hover:-translate-y-1 group-data-[active=true]:-translate-y-1">
        <Layers3 className="size-4" aria-hidden />
      </span>
      <span className="absolute bottom-[18%] left-[17%] grid size-9 place-items-center rounded-full bg-white/80 text-neutral-700 shadow-sm transition-transform duration-500 group-hover:-translate-x-1 group-data-[active=true]:-translate-x-1 group-hover:translate-y-1 group-data-[active=true]:translate-y-1">
        <Check className="size-4" aria-hidden />
      </span>
    </div>
  );
}

function ScalingVisual() {
  const line = "M0 90 C25 86 28 63 52 68 C74 72 79 91 102 74 C122 58 123 38 146 43 C168 48 172 71 193 62 C215 53 219 22 241 27 C263 32 266 47 286 36 C301 28 306 15 320 8";
  const area = `${line} L320 120 L0 120 Z`;

  return (
    <div className="relative h-52 overflow-hidden rounded-[1.5rem] bg-[#f0f4ee] p-5">
      <div className="flex items-end justify-between border-b-2 border-dashed border-[#7eaa78]/70 pb-3">
        <span className="text-xl font-semibold tracking-tight text-neutral-950">Scaling</span>
        <span className="text-xs font-medium text-[#477b45]">Growth over time</span>
      </div>
      <svg
        viewBox="0 0 320 120"
        preserveAspectRatio="none"
        className="absolute inset-x-5 bottom-4 h-[58%] w-[calc(100%-2.5rem)] overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="achievement-growth-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#83ba7b" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#83ba7b" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d={area}
          fill="url(#achievement-growth-fill)"
          className="origin-bottom scale-y-[.82] opacity-55 transition-[scale,opacity] duration-500 group-hover:scale-y-100 group-hover:opacity-95 group-data-[active=true]:scale-y-100 group-data-[active=true]:opacity-95"
        />
        <path
          d={line}
          fill="none"
          stroke="#70aa68"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          className="[stroke-dashoffset:0.22] opacity-80 transition-[stroke-dashoffset,opacity] duration-700 group-hover:[stroke-dashoffset:0] group-hover:opacity-100 group-data-[active=true]:[stroke-dashoffset:0] group-data-[active=true]:opacity-100"
        />
      </svg>
    </div>
  );
}

const achievementCards = [
  {
    title: "25+ brands served",
    description: "Cross-industry experience shaped around each team’s goals.",
    Visual: BrandsVisual,
  },
  {
    title: "5+ years of experience",
    description: "Product thinking and dependable engineering, refined through real projects.",
    Visual: ExperienceVisual,
  },
  {
    title: "Empowering brands to scale",
    description: "We help teams focus resources on innovation and sustainable growth.",
    Visual: ScalingVisual,
  },
];

function AchievementCard({ card: { title, description, Visual }, projects, replayOnScroll }: {
  card: (typeof achievementCards)[number];
  projects: ProjectPreview[];
  replayOnScroll: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!replayOnScroll || !node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.35);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [replayOnScroll]);
  const active = replayOnScroll && visible;
  return (
    <article
      ref={ref}
      data-active={active}
      className="group rounded-[2rem] border border-black/[0.06] bg-white/85 p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.045)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_46px_rgba(0,0,0,0.09)] sm:p-4"
    >
      <Visual projects={projects} active={active} />
      <div className="px-2 pb-3 pt-5 sm:px-2.5">
        <h3 className="text-[19px] font-semibold tracking-tight text-neutral-950 sm:text-xl">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{description}</p>
      </div>
    </article>
  );
}

export function Achievements({ projects }: { projects: ProjectPreview[] }) {
  const replayOnScroll = useMediaQuery("(max-width: 47.999rem) and (prefers-reduced-motion: no-preference)");
  return (
    <PageSection id="achievements" spacing="sm" containerClassName="space-y-8">
      <SectionHeader
        title="Our Achievements"
        description="Trusted partnerships, thoughtful product work, and one team through every stage."
        className="max-w-3xl"
      />

      <div className="mx-auto grid w-full max-w-5xl gap-5 md:grid-cols-3 md:gap-6">
        {achievementCards.map(card => (
          <AchievementCard key={card.title} card={card} projects={projects} replayOnScroll={replayOnScroll} />
        ))}
      </div>
    </PageSection>
  );
}
