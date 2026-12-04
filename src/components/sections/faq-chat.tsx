"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Minus,
  Plus,
} from "lucide-react";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { FadeUp } from "@/components/animations/reveal";
import { homeFaqs } from "@/data/faq";
import { BrandLogo } from "@/components/brand/brand-logo";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { easings } from "@/lib/animations";

const MOBILE_FAQ_COUNT = 6;

function TypingDots() {
  return (
    <span className="flex items-center gap-1 px-1 py-0.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-neutral-400"
          style={{
            animation: "faq-dot 1s ease-in-out infinite",
            animationDelay: `${i * 0.16}s`,
          }}
        />
      ))}
    </span>
  );
}

function StudioMark() {
  return <BrandLogo size={36} alt="" className="size-9 shrink-0 p-1 dark:invert" />;
}

function AnswerBody({
  text,
  typing,
  reduceMotion,
}: {
  text: string;
  typing: boolean;
  reduceMotion: boolean;
}) {
  const [shown, setShown] = useState(reduceMotion || !typing ? text : "");

  useEffect(() => {
    if (reduceMotion || typing) {
      setShown(typing ? "" : text);
      return;
    }

    setShown("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, 8);

    return () => window.clearInterval(id);
  }, [text, typing, reduceMotion]);

  return (
    <div className="relative">
      <p className="invisible text-base leading-relaxed" aria-hidden>
        {text}
      </p>
      <div className="absolute inset-0 overflow-hidden">
        {typing ? (
          <TypingDots />
        ) : (
          <p className="text-base leading-relaxed text-neutral-700 dark:text-white/80">
            {shown}
            {shown.length < text.length ? (
              <span className="ml-0.5 inline-block h-[1em] w-px translate-y-0.5 bg-neutral-400" />
            ) : null}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * FAQ — accordion cards on mobile, chat-style replies on desktop.
 */
export function FaqChat() {
  const reduceMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState(homeFaqs[0].id);
  const [expanded, setExpanded] = useState(true);
  const openId = expanded ? selectedId : null;
  const [phase, setPhase] = useState<"idle" | "typing" | "done">("done");
  const typingTimer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  const open = (id: string, withTyping: boolean) => {
    window.clearTimeout(typingTimer.current);

    if (openId === id) {
      setExpanded(false);
      setPhase("idle");
      return;
    }

    setSelectedId(id);
    setExpanded(true);
    if (reduceMotion || !withTyping) {
      setPhase("done");
      return;
    }
    setPhase("typing");
    typingTimer.current = window.setTimeout(() => setPhase("done"), 720);
  };

  const mobileFaqs = homeFaqs.slice(0, MOBILE_FAQ_COUNT);

  return (
    <PageSection id="faq" spacing="sm" containerClassName="space-y-10">
      <SectionHeader
        title="Frequently asked questions"
        className="max-w-3xl"
      />

      <noscript>
        {homeFaqs.map(({ id, question, answer }) => (
          <details key={id} className="mx-auto max-w-3xl border-b py-3">
            <summary>{question}</summary><p className="mt-2">{answer}</p>
          </details>
        ))}
      </noscript>
      <div className="interactive-faq grid w-full min-w-0 items-start gap-8 [overflow-anchor:none] lg:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.9fr)] lg:gap-12 xl:gap-16">
        <div className="w-full min-w-0 max-w-full">
          <FadeUp className="w-full">
            <div className="space-y-3 md:hidden">
              {mobileFaqs.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <article
                    key={item.id}
                    className="w-full min-w-0 max-w-full overflow-hidden rounded-[1.35rem] border border-black/[0.06] bg-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-white/[0.06]"
                  >
                    <button
                      type="button"
                      onClick={() => open(item.id, false)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-mobile-${item.id}`}
                      className="flex w-full min-w-0 items-center justify-between gap-3 px-4 py-4 text-left"
                    >
                      <span className="min-w-0 flex-1 break-words text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-mobile-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: easings.outExpo }}
                          className="overflow-hidden"
                        >
                          <div className="mx-4 h-px bg-black/[0.08] dark:bg-white/10" />
                          <div className="min-w-0 px-4 pb-4 pt-3">
                            <p className="w-full min-w-0 break-words text-sm leading-6 text-muted-foreground">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>

            <div className="hidden h-full rounded-[1.75rem] border border-black/[0.06] bg-white/85 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.06] md:block sm:p-5">
              <div className="flex flex-col gap-3">
                {homeFaqs.map((item) => {
                  const isOpen = openId === item.id;

                  return (
                    <div key={item.id} className="flex flex-col gap-2.5">
                      <div className="ml-auto grid w-full max-w-[42rem] grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-2">
                        <button
                          type="button"
                          onClick={() => open(item.id, true)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-${item.id}`}
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-xl transition-colors",
                            isOpen
                              ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                              : "bg-neutral-100 text-neutral-600 dark:bg-white/12 dark:text-white/70"
                          )}
                        >
                          {isOpen ? (
                            <Minus className="size-3.5" strokeWidth={2.2} />
                          ) : (
                            <Plus className="size-3.5" strokeWidth={2.2} />
                          )}
                          <span className="sr-only">
                            {isOpen ? "Hide answer" : "Show answer"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => open(item.id, true)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-${item.id}`}
                          className={cn(
                            "min-h-[3.5rem] w-full rounded-2xl px-4 py-3 text-left text-base font-medium tracking-tight transition-colors",
                            isOpen
                              ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                              : "bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-white/80"
                          )}
                        >
                          {item.question}
                        </button>
                      </div>

                      {isOpen ? (
                        <motion.div
                          id={`faq-${item.id}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, ease: easings.springSoft }}
                          className="ml-auto flex w-[calc(100%-2.5rem)] max-w-[39.5rem] items-center gap-2"
                        >
                          <StudioMark />
                          <div className="min-w-0 flex-1 rounded-2xl rounded-bl-md bg-neutral-50 px-3.5 py-3 dark:bg-white/8">
                            <AnswerBody
                              text={item.answer}
                              typing={phase === "typing"}
                              reduceMotion={Boolean(reduceMotion)}
                            />
                          </div>
                        </motion.div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>

        <div className="relative isolate hidden h-[clamp(25rem,38vw,32rem)] w-full self-start overflow-hidden rounded-[2rem] border border-black/[0.06] bg-[#f3ede9] shadow-[0_18px_44px_rgba(45,35,27,0.08)] lg:block">
          <div aria-hidden className="absolute inset-x-0 top-0 bottom-14">
            {homeFaqs.map(({ id }) => (
              <div
                key={id}
                className={cn(
                  "absolute inset-0 transition-opacity duration-200 motion-reduce:transition-none",
                  selectedId === id ? "opacity-100" : "opacity-0"
                )}
              >
                <Image
                  src={`/images/faq/${id}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 480px, 0px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/90" />
          <SmoothAnchor
            href="/contact"
            className="group absolute bottom-6 left-1/2 z-20 inline-flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-neutral-950 py-2 pl-4 pr-2 text-[0.875rem] font-medium text-white shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-colors hover:bg-neutral-800 sm:bottom-7 sm:gap-3 sm:pl-5 sm:text-sm"
          >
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
