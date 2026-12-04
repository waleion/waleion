"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { homeFaqs } from "@/data/faq";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { cn } from "@/lib/utils";

export function FaqChat() {
  const [{ selectedId, expanded }, setSelection] = useState({
    selectedId: homeFaqs[0].id,
    expanded: true,
  });

  function select(id: string) {
    setSelection(previous => ({
      selectedId: id,
      expanded: previous.selectedId !== id || !previous.expanded,
    }));
  }

  return (
    <PageSection id="faq" spacing="sm" containerClassName="space-y-10">
      <SectionHeader title="Frequently asked questions" className="max-w-3xl" />
      <noscript>
        {homeFaqs.map(({ id, question, answer }) => (
          <details key={id} className="mx-auto max-w-3xl border-b py-3">
            <summary>{question}</summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </noscript>
      <div className="interactive-faq grid w-full min-w-0 items-start gap-8 [overflow-anchor:none] lg:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.9fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0 space-y-3 md:rounded-[1.75rem] md:border md:border-black/[0.06] md:bg-white/85 md:p-5 md:shadow-[0_16px_40px_rgba(0,0,0,0.05)] md:dark:border-white/10 md:dark:bg-white/[0.06]">
          {homeFaqs.map(({ id, question, answer }) => {
            const open = expanded && selectedId === id;
            return (
              <div
                key={id}
                className="overflow-hidden rounded-[1.35rem] border border-black/[0.06] bg-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] md:rounded-2xl md:bg-neutral-50 md:shadow-none dark:border-white/10 dark:bg-white/[0.06]"
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${id}`}
                    aria-controls={`faq-answer-${id}`}
                    aria-expanded={open}
                    onClick={() => select(id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-[15px] font-semibold leading-snug tracking-tight transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-4 motion-reduce:transition-none md:px-5 md:text-base md:font-medium",
                      open && "md:bg-neutral-950 md:text-white md:dark:bg-white md:dark:text-neutral-950"
                    )}
                  >
                    {question}
                    <ChevronDown
                      aria-hidden
                      className={cn("size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-answer-${id}`}
                  role="region"
                  aria-labelledby={`faq-question-${id}`}
                  aria-hidden={!open}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="mx-4 border-t border-black/[0.08] pt-3 pb-4 text-sm leading-6 text-muted-foreground md:mx-5 md:border-0 md:text-base md:leading-relaxed dark:border-white/10">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="relative isolate hidden h-[clamp(25rem,38vw,32rem)] w-full self-start overflow-hidden rounded-[2rem] border border-black/[0.06] bg-[#f3ede9] shadow-[0_18px_44px_rgba(45,35,27,0.08)] lg:block">
          <div aria-hidden className="absolute inset-x-0 top-0 bottom-14">
            {homeFaqs.map(({ id }) => (
              <div key={id} className={cn("absolute inset-0", selectedId === id ? "faq-art-selected" : "invisible")}>
                <Image src={`/images/faq/${id}.webp`} alt="" fill sizes="(min-width: 1024px) 480px, 0px" className="object-contain" />
              </div>
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/90" />
          <SmoothAnchor href="/contact" className="group absolute bottom-7 left-1/2 z-20 inline-flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-neutral-950 py-2 pl-5 pr-2 text-sm font-medium text-white shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-colors hover:bg-neutral-800">
            Start a conversation
            <span className="grid size-8 place-items-center rounded-full bg-white/15 transition-colors group-hover:bg-white/25">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </SmoothAnchor>
        </div>
      </div>
    </PageSection>
  );
}
