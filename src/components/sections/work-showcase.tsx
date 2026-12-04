"use client";

import type { ClientLogo } from "@/data/trust";
import { PreparedImage } from "@/components/media/prepared-image";
import { ProjectBrandRow } from "@/components/sections/brand-marks";
import type { WorkShowcaseItem } from "@/data/work-showcase";
import { cn } from "@/lib/utils";

function ShowcaseCard({ item, hidden, priority }: { item: WorkShowcaseItem; hidden?: boolean; priority: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={cn(
        "flex w-[min(88vw,32rem)] shrink-0 flex-col rounded-[2rem] border border-black/[0.06] bg-white/90 p-2",
        "shadow-[0_8px_30px_rgba(0,0,0,0.05)]",
        "dark:border-white/10 dark:bg-white/[0.07]"
      )}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[1.65rem] bg-neutral-100 dark:bg-white/5">
        <PreparedImage
          src={item.image}
          alt={hidden ? "" : `${item.name} product screenshot`}
          priority={priority}
          fill
          sizes="(max-width: 768px) 88vw, 512px"
          className="object-contain"
        />
      </div>
    </div>
  );
}

function ShowcaseRow({ items, hidden }: { items: WorkShowcaseItem[]; hidden?: boolean }) {
  return (
    <div className="flex gap-5 pr-5" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <ShowcaseCard key={item.id} item={item} hidden={hidden} priority={!hidden && index === 0} />
      ))}
    </div>
  );
}

/** Continuous image cards with a company mark strip below the hero. */
export function WorkShowcase({ items, brands }: { items: WorkShowcaseItem[]; brands: ClientLogo[] }) {
  return (
    <div
      role="region"
      aria-label="Recent client work"
      className="work-marquee relative overflow-hidden bg-transparent pb-8 pt-2 md:pb-10 md:pt-4"
    >
      <div className="work-marquee-viewport">
        <div className="work-marquee-track flex w-max">
          <ShowcaseRow items={items} />
          <ShowcaseRow items={items} hidden />
        </div>
      </div>
      <ProjectBrandRow brands={brands} />
    </div>
  );
}
