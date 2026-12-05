import Link from "next/link";
import { ArrowUpRight, Smile } from "lucide-react";
import { PageSection } from "@/components/layout/page-section";
import { FadeUp } from "@/components/animations/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const services = [
  "Product strategy",
  "Product design",
  "Web development",
  "App development",
  "AI products",
  "SaaS platforms",
  "Cloud & DevOps",
  "API integrations",
];

function ServiceTicker() {
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-[#f2eee8] py-6 text-neutral-950 shadow-[0_18px_45px_rgba(0,0,0,0.12)] sm:py-8">
      <p className="mb-5 text-center text-sm text-neutral-600 sm:mb-7">
        Good products are our thing <Smile className="inline size-4 align-[-3px]" strokeWidth={1.8} aria-hidden />
      </p>
      <div className="relative overflow-hidden" role="region" aria-label="Waleion services">
        <div className="service-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              aria-hidden={copy === 1}
            >
              {services.map((service) => (
                <span
                  key={`${copy}-${service}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-black/[0.08] bg-neutral-950 px-4 py-2.5 text-sm text-white sm:px-5 sm:py-3"
                >
                  <span className="size-1.5 rounded-full bg-white/60" aria-hidden />
                  {service}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Closing conversion section and continuous services marquee. */
export function FinalCta() {
  return (
    <PageSection id="contact" spacing="sm">
      <FadeUp className="mx-auto w-full max-w-6xl">
        <section className="overflow-hidden rounded-[2rem] bg-[#151515] px-5 py-12 text-center text-white shadow-[0_24px_70px_rgba(0,0,0,0.12)] sm:rounded-[2.5rem] sm:px-8 sm:py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="whitespace-nowrap text-[clamp(1.35rem,4vw,3.5rem)] font-medium leading-tight tracking-[-0.045em]">
              Let&apos;s build what&apos;s next.
            </h2>
            <Link
              href="/contact"
              prefetch={false}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 rounded-full bg-white px-6 text-neutral-950 shadow-[0_8px_24px_rgba(255,255,255,0.12)] hover:bg-white/90"
              )}
            >
              Let&apos;s connect
              <ArrowUpRight className="ml-2 size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-12 text-left sm:mt-16">
            <ServiceTicker />
          </div>
        </section>
      </FadeUp>
    </PageSection>
  );
}
