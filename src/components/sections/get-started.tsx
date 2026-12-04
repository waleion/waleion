"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Check, Lightbulb, Sparkles } from "lucide-react";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { getStartedSteps, type GetStartedStep } from "@/data/get-started";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";
import { easings } from "@/lib/animations";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

function VisionPanel() {
  return (
    <div className="flex h-full items-center justify-center p-4 sm:p-6">
      <div className="flex h-full w-full max-w-lg flex-col justify-center gap-3 overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 dark:border-white/10 dark:from-blue-950/30 dark:via-neutral-950 dark:to-indigo-950/30 sm:p-6">
        <div className="max-w-[88%] rounded-2xl border border-black/[0.04] bg-white p-4 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-200">
              <Lightbulb className="size-4" strokeWidth={1.8} />
            </span>
            <span className="text-xs font-semibold text-foreground">Your idea</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">
            I want to build a product that makes everyday work simpler.
          </p>
        </div>

        <div className="ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-neutral-950 px-4 py-3 text-white shadow-[0_12px_28px_rgba(0,0,0,0.12)] dark:bg-white dark:text-neutral-950">
          <p className="text-[11px] font-medium text-white/65 dark:text-neutral-600">
            Waleion
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            Let’s clarify the goals and map a focused first plan.
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.04] bg-white p-4 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-neutral-100 text-foreground dark:bg-white/10">
              <CalendarDays className="size-5" strokeWidth={1.7} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">Discovery conversation</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Goals · users · next steps</p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}

function CollaboratePanel() {
  const rows = ["Goals and scope", "Priorities", "Timeline"];

  return (
    <div className="flex h-full items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-[2rem] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-white/10 dark:from-violet-950/30 dark:via-neutral-950 dark:to-indigo-950/30 sm:p-6">
        <div className="rounded-2xl border border-black/[0.04] bg-white p-5 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.08]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Project plan
          </p>
          <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">
            A clear path forward
          </p>
          <ul className="mt-5 space-y-2.5">
          {rows.map((row) => (
            <li
              key={row}
              className="flex items-center gap-3 rounded-xl bg-neutral-50 px-3 py-3 dark:bg-white/[0.06]"
            >
              <span className="grid size-6 place-items-center rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
                <Check className="size-3.5" strokeWidth={2.4} />
              </span>
              <span className="flex-1 text-[13px] font-medium text-foreground">
                {row}
              </span>
              <span className="text-[11px] text-muted-foreground">Agreed</span>
            </li>
          ))}
          </ul>
        </div>
        <div className="mt-3 rounded-2xl border border-black/[0.04] bg-white p-4 dark:border-white/10 dark:bg-white/[0.08]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Milestones</p>
            <span className="text-xs text-muted-foreground">Plan together</span>
          </div>
          <div className="mt-4 flex gap-2">
            {[
              ["Discovery", "bg-blue-500"],
              ["Design", "bg-indigo-400"],
              ["Build", "bg-violet-300"],
            ].map(([label, color]) => (
              <div key={label} className="flex-1">
                <div className={cn("h-2 rounded-full", color)} />
                <p className="mt-2 text-[10px] text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BuildPanel() {
  return (
    <div className="flex h-full items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-blue-50 p-5 dark:border-white/10 dark:from-sky-950/30 dark:via-neutral-950 dark:to-blue-950/30 sm:p-6">
        <div className="rounded-2xl border border-black/[0.04] bg-white p-5 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.08]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/15 dark:text-blue-200">
                <Sparkles className="size-4" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Product delivery</p>
                <p className="text-xs text-muted-foreground">Design · build · launch</p>
              </div>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700 dark:bg-blue-400/15 dark:text-blue-200">
              In progress
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {[
              ["Design", "Complete", true],
              ["Build", "In progress", false],
              ["Launch", "Next", false],
            ].map(([label, status, complete]) => (
              <div key={label as string} className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-full",
                    complete
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                      : "border border-neutral-300 text-transparent dark:border-white/20"
                  )}
                >
                  {complete ? <Check className="size-3.5" strokeWidth={2.4} /> : null}
                </span>
                <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
                <span className="text-xs text-muted-foreground">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepVisual({ id }: { id: GetStartedStep["id"] }) {
  if (id === "vision") return <VisionPanel />;
  if (id === "collaborate") return <CollaboratePanel />;
  return <BuildPanel />;
}

/**
 * How to get started — hover a step, left visual slides up.
 */
export function GetStarted({ asPage = false }: { asPage?: boolean }) {
  const [active, setActive] = useState<GetStartedStep["id"]>("vision");
  const reduceMotion = usePrefersReducedMotion();
  const current = getStartedSteps.find((s) => s.id === active)!;

  return (
    <PageSection id="get-started" spacing="sm" containerClassName="space-y-8">
      <SectionHeader
        label="Getting started"
        title={`How to Get Started with ${SITE.name}`}
        description="A clear, collaborative path from your first conversation to launch."
        headingAs={asPage ? "h1" : "h2"}
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="relative mx-auto hidden h-[380px] w-full max-w-lg overflow-hidden lg:block lg:h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 72 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 48 }
              }
              transition={{
                duration: 0.55,
                ease: easings.outExpo,
              }}
              className="absolute inset-0"
              aria-hidden
            >
              <StepVisual id={active} />
            </motion.div>
          </AnimatePresence>
          <p className="sr-only">{current.visualLabel}</p>
        </div>

        <ol className="flex flex-col gap-3">
          {getStartedSteps.map((item) => {
            const isActive = item.id === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onPointerEnter={() => setActive(item.id)}
                  onFocus={() => setActive(item.id)}
                  onClick={() => setActive(item.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "w-full rounded-[1.5rem] border px-6 py-5 text-left transition-all duration-300",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                    isActive
                      ? "border-black/[0.04] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
                      : "border-transparent bg-transparent hover:border-black/[0.06] hover:bg-white/75 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] dark:hover:border-white/10 dark:hover:bg-white/[0.04]"
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-semibold tracking-[0.14em]",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-foreground md:text-lg">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 max-w-md text-sm leading-relaxed text-muted-foreground"
                    )}
                  >
                    {item.description}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </PageSection>
  );
}
