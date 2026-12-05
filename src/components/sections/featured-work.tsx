import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { PageSection } from "@/components/layout/page-section";
import { WorkSlideshow } from "@/components/projects/work-slideshow";
import { shippedProjects } from "@/data/projects";

/**
 * Homepage work — clean white project cards.
 */
export function FeaturedWork() {
  return (
    <PageSection id="work" spacing="sm" containerClassName="space-y-8">
      <SectionHeader
        label="Our Works"
        title="Our Work Speaks for Itself"
        description="Explore real products we’ve designed and built."
        className="max-w-3xl"
      />

      <div className="space-y-5">
        <WorkSlideshow projects={shippedProjects.map(({ slug, name, subtitle, status, cover }) => ({ slug, name, subtitle, status, cover }))} />

        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <p className="whitespace-nowrap text-[1rem] font-medium tracking-tight text-foreground">
            Ship your project next.
          </p>
          <Link
            href="/contact"
            prefetch={false}
            className="inline-flex items-center gap-0.5 whitespace-nowrap text-[1rem] font-medium text-neutral-600 underline decoration-neutral-400 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-950"
          >
            Contact us <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </PageSection>
  );
}
