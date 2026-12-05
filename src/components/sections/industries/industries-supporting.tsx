"use client";

import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import styles from "./industries-benefits.module.css";
import { industryBenefits } from "@/data/industries-page";

export function IndustryBenefits() {
  return (
    <PageSection id="benefits" spacing="sm" containerClassName="space-y-10">
      <SectionHeader
        title="Why choose Waleion?"
        narrow={false}
        className="[&>p]:w-full [&>p]:max-w-none"
        description="We design for the way you work and support your software as it grows."
      />
      <Stagger className={styles.grid}>
        {industryBenefits.map((item, index) => (
          <StaggerItem key={item.id} className="flex min-w-0 gap-4 px-4 py-5 md:px-6 md:py-7">
            <span className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-sm font-medium tracking-tight text-foreground md:text-base">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </PageSection>
  );
}
