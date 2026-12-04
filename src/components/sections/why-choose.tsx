import { PageSection } from "@/components/layout/page-section";
import { SectionHeader } from "@/components/layout/section-header";
import { FadeUp } from "@/components/animations/reveal";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { WhyChooseIcon } from "@/components/sections/why-choose-icons";
import { whyChooseItems } from "@/data/why";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function WhyChoose() {
  return (
    <PageSection id="why-choose" spacing="sm" containerClassName="space-y-10">
      <SectionHeader
        title={`Why Choose ${SITE.name}?`}
        description="A product studio focused on meaningful results and lasting growth."
      />

      <ul className="mx-auto grid max-w-6xl list-none gap-x-8 gap-y-9 border-t border-dashed border-foreground/15 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12 lg:pt-10">
        {whyChooseItems.map((item) => (
          <li
            key={item.id}
            className="flex min-w-0 flex-col items-center text-center"
          >
            <WhyChooseIcon id={item.id} />
            <h3 className="mt-3 text-balance text-base font-semibold tracking-tight text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 max-w-[33ch] text-pretty text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      <FadeUp className="flex justify-center">
        <SmoothAnchor
          href="/contact"
          className={cn(
            "inline-flex items-center rounded-full bg-neutral-950 px-7 py-3 text-sm font-medium text-white",
            "shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-all duration-300",
            "hover:-translate-y-0.5 hover:bg-neutral-800",
            "dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
          )}
        >
          Reserve Your Slot
        </SmoothAnchor>
      </FadeUp>
    </PageSection>
  );
}
