"use client";

import { PreparedImage } from "@/components/media/prepared-image";
import { BrandLogo } from "@/components/brand/brand-logo";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CTA_NAV } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { easings } from "@/lib/animations";
import styles from "./hero.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.12 + i * 0.12,
      duration: 0.8,
      ease: easings.outExpo,
    },
  }),
};

const AVATARS = [
  "/images/reviews/1.png",
  "/images/reviews/2.png",
  "/images/reviews/3.png",
] as const;

/** Sharp 5-point star — solid black, no soft lucide curves. */
function SharpStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("size-3 shrink-0", className)}
    >
      <path
        fill="currentColor"
        d="M12 1.6 14.94 8.3l7.26.74-5.46 4.72 1.6 7.12L12 17.28 5.66 20.88l1.6-7.12L1.8 9.04l7.26-.74L12 1.6Z"
      />
    </svg>
  );
}

function HeroCta() {
  return (
    <SmoothAnchor
      href={CTA_NAV.href}
      className={cn(
        styles.callButton,
        "inline-flex items-center gap-2.5 rounded-full bg-neutral-950 py-1.5 pl-1.5 pr-5",
        "shadow-[0_10px_30px_rgba(0,0,0,0.18)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        "dark:bg-neutral-950"
      )}
    >
      <span aria-hidden="true" className="inline-flex shrink-0 items-center">
        <BrandLogo ivory alt="" size={36} className="size-9 shrink-0 p-1" />
        <span className={styles.callReveal}>
          <span className="flex min-w-0 items-center overflow-hidden">
            <span className="mx-1.5 flex-none leading-none text-white/75">+</span>
            <span className="grid size-9 flex-none place-items-center rounded-full bg-[#faf0e2] text-xs font-medium leading-none text-[#161616]">You</span>
          </span>
        </span>
      </span>
      <span className="whitespace-nowrap text-sm font-medium leading-none text-white">Book a 30-min call</span>
    </SmoothAnchor>
  );
}

export function Hero({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="home" className="relative isolate bg-transparent">
      <Container
        size="wide"
        className="relative z-10 flex w-full flex-col items-center justify-center pt-[calc(var(--header-height)+1.5rem)] pb-12 text-center md:pb-24 md:pt-[calc(var(--header-height)+2.5rem)]"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
          <motion.div
            data-reveal=""
            custom={0}
            variants={fadeUp}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            className="mb-6"
          >
            <SmoothAnchor
              href={CTA_NAV.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/80 px-3.5 py-1.5",
                "text-[0.875rem] font-medium text-foreground shadow-soft-xs backdrop-blur-md",
                "transition-colors duration-300 hover:bg-white",
                "dark:border-white/12 dark:bg-white/8 dark:hover:bg-white/12"
              )}
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/50" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Now accepting new projects
              <span aria-hidden className="text-muted-foreground">
                →
              </span>
            </SmoothAnchor>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="font-semibold tracking-[var(--tracking-tight)] text-[clamp(1.5rem,0.875rem+3vw,3rem)] leading-[1.12] text-foreground"
          >
            <span className="block">Your Partner in Software</span>{" "}
            <span className="block">From <span className="hidden sm:inline">the First </span>Sketch to Launch.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial={false}
            animate="visible"
            className="mt-4 max-w-full text-[1rem] leading-relaxed text-muted-foreground md:mt-5 md:text-base"
          >
            <span className="sm:hidden">
              <span className="block">Websites, mobile apps and AI tools</span>{" "}
              <span className="block">for teams across India and beyond.</span>
            </span>
            <span className="hidden sm:block">
              <span className="block">We partner with founders and teams in India and around the world to</span>{" "}
              <span className="block">design and launch websites, mobile apps and AI tools.</span>
            </span>
          </motion.p>

          <motion.div
            data-reveal=""
            custom={3}
            variants={fadeUp}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            className="mt-7 flex flex-col items-center md:mt-8"
          >
            <HeroCta />

            <div
              className="mt-5 flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2"
            >
              <span className="flex items-center" aria-hidden>
                {AVATARS.map((src, i) => (
                  <span
                    key={src}
                    className={cn("relative z-[1] size-10 overflow-hidden rounded-full border-[3px] border-background", i > 0 && "-ml-3")}
                  >
                    <PreparedImage
                      src={src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                ))}
                <span className="relative z-10 -ml-3 grid size-10 shrink-0 place-items-center rounded-full border-[3px] border-background bg-white text-sm font-semibold text-neutral-900 shadow-sm">
                  +25
                </span>
              </span>
              <span className="flex flex-col items-start gap-0.5 text-left">
                <span className="flex items-center gap-1 text-[0.875rem] font-semibold text-neutral-950">
                  <span>5.0</span>
                  <span className="flex items-center gap-0.5" aria-hidden>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <SharpStar key={index} className="size-4" />
                    ))}
                  </span>
                </span>
                <span className="text-[0.875rem] font-medium text-muted-foreground">From 25+ reviews</span>
              </span>
            </div>
          </motion.div>
        </div>
      </Container>

      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}
