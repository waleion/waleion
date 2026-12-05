import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PreparedImage } from "@/components/media/prepared-image";
import { buttonVariants } from "@/components/ui/button";
import { industriesPageCopy } from "@/data/industries-page";
import { cn } from "@/lib/utils";

export function IndustriesHero() {
  const { hero } = industriesPageCopy;

  return (
    <section aria-labelledby="industries-title">
      <Container size="wide" className="grid min-h-dvh content-center items-center gap-7 pt-[calc(var(--header-height)+clamp(2.5rem,5vw,5rem))] pb-8 md:grid-cols-2 md:gap-[clamp(2rem,6vw,6rem)] md:pb-14">
        <div className="text-left">
          <h1 id="industries-title" className="max-w-[13ch] text-balance text-[clamp(2.2rem,4.8vw,4.5rem)] leading-[1.02] font-semibold tracking-[-.055em]">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[44ch] text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed text-muted-foreground">
            {hero.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-5")}>Discuss your project</Link>
            <Link href="/work" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-5")}>View our work</Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-[clamp(1rem,2vw,1.5rem)] border border-black/10 bg-[#f4f0e9]">
          <div className="relative aspect-[3/2]">
            <PreparedImage
              src="/images/projects/zentra-cover.png"
              alt="Zentra’s personal finance dashboard on a laptop and phone"
              fill
              priority
              sizes="(max-width: 767px) 94vw, (max-width: 1280px) 45vw, 590px"
              className="object-cover mix-blend-multiply"
            />
          </div>
          <figcaption className="bg-[#20201f] text-[#faf7f0]">
            <Link href="/projects/zentra" aria-label="View the Zentra personal finance project" className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm focus-visible:outline-offset-[-3px]">
              <span><strong className="font-semibold">Zentra</strong><span className="ml-3 text-[#d5cec2]">Personal finance</span></span>
              <ArrowUpRight size={17} aria-hidden />
            </Link>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
