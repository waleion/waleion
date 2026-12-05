import Link from "next/link";

import { PreparedImage } from "@/components/media/prepared-image";
import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import {
  solutionGridItems,
  type SolutionGridItem,
} from "@/data/solutions-grid";
import { cn } from "@/lib/utils";
import styles from "./solutions-grid.module.css";

function SolutionPreview({ item }: { item: SolutionGridItem }) {
  return (
    <div className="relative isolate mx-auto aspect-[168/110] w-full max-w-[8.15rem] sm:max-w-[10.5rem]">
      {item.images.map((src, index) => (
        <div
          key={src}
          className={cn(
            styles.frame,
            "absolute aspect-[3/2] w-[59%] rounded-xl bg-[#f2eee8] shadow-[0_8px_24px_rgba(0,0,0,0.10)] ring-1 ring-black/5",
            index === 0 ? "top-[21%] left-[2%] -rotate-[8deg]" : "top-[8%] right-[2%] z-10 rotate-[8deg]",
          )}
        >
          <PreparedImage
            src={src}
            alt={item.imageAlts[index]}
            fill
            fit="contain"
            sizes="(max-width: 639px) 77px, 100px"
            className="rounded-[inherit] object-contain"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Solutions grid — two product images per item.
 */
export function SolutionsGrid() {
  return (
    <PageSection id="services" spacing="sm" containerClassName="space-y-8">
      <SectionHeader
        title="Solutions Tailored for Your Growth"
        description="Custom software, AI, and digital products built to help businesses grow."
        className="max-w-3xl"
      />

      <Stagger className="mx-auto grid max-w-4xl grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-3">
        {solutionGridItems.map((item, index) => {
          const isLastOnTwoCol =
            index === solutionGridItems.length - 1 &&
            solutionGridItems.length % 2 === 1;

          return (
            <StaggerItem
              key={item.id}
              className={cn(
                isLastOnTwoCol && "col-span-2 flex justify-center lg:col-span-1"
              )}
            >
              <Link href={`/services/${item.slug}`} prefetch={false} className={cn(
                  styles.serviceLink,
                  "flex w-full flex-col items-center rounded-xl text-center focus-visible:outline-2 focus-visible:outline-offset-4",
                  isLastOnTwoCol && "max-w-[calc((100%-0.75rem)/2)] sm:max-w-[calc((100%-2rem)/2)] lg:max-w-none",
                )}>
                <SolutionPreview item={item} />
                <h3 className="mt-1.5 max-w-[9.5rem] text-balance text-[12px] font-medium leading-snug tracking-tight text-foreground sm:mt-2 sm:max-w-none sm:text-[13px] md:text-sm">
                  {item.title}
                </h3>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </PageSection>
  );
}
