import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { createPageMetadata, webPageJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { PAGE_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/constants/site";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.contact);

function ContactIntro() {
  return (
    <div className="mx-auto max-w-md text-center lg:mx-0 lg:text-left">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        Contact
      </p>
      <h1 className="mt-3 text-balance font-semibold tracking-[var(--tracking-tight)] text-[clamp(1.65rem,3.6vw,2.75rem)] leading-[1.12] text-foreground">
        Let’s talk
      </h1>
      <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
        <span className="lg:hidden">Tell us about your project.</span>
        <span className="hidden lg:inline">
          Share a short brief. {SITE.responseTime}. No pitch-deck cycle — a
          product conversation.
        </span>
      </p>
    </div>
  );
}

function ContactDetails() {
  const cardClass =
    "flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/80 px-3.5 py-3 text-left dark:border-white/10 dark:bg-white/[0.06]";

  return (
    <ul className="flex flex-col space-y-3">
      <li>
        <a
          href={`mailto:${SITE.email}`}
          className={`${cardClass} transition-colors hover:border-black/10`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white text-foreground dark:border-white/10 dark:bg-white/5">
            <Mail className="size-3.5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Email
            </span>
            <span className="mt-0.5 block text-sm font-medium tracking-tight text-foreground">
              {SITE.email}
            </span>
          </span>
        </a>
      </li>

      <li>
        <div className={cardClass}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white text-foreground dark:border-white/10 dark:bg-white/5">
            <Clock className="size-3.5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Office Hours
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-sm font-medium tracking-tight text-foreground">
                {SITE.businessDays}
              </span>
              <span className="demand-alive inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-tight text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200 max-[420px]:gap-1 max-[420px]:px-1.5">
                <span
                  className="demand-alive-dot size-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
                  aria-hidden
                />
                Sat &amp; Sun — High demand
              </span>
            </span>
            <span className="mt-1 block text-[0.875rem] text-muted-foreground">
              {SITE.businessHours}
            </span>
          </span>
        </div>
      </li>

      <li>
        <div className={cardClass}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white text-foreground dark:border-white/10 dark:bg-white/5">
            <MapPin className="size-3.5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Location
            </span>
            <span className="mt-0.5 block text-sm font-medium tracking-tight text-foreground">
              Bengaluru, Karnataka
            </span>
            <span className="mt-1 block text-[0.875rem] text-muted-foreground">
              {SITE.location}
            </span>
          </span>
        </div>
      </li>
    </ul>
  );
}

export default function ContactPage() {
  return (
    <section>
      <JsonLd
        data={webPageJsonLd({ ...PAGE_SEO.contact, type: "ContactPage" })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Container
        size="wide"
        className="flex min-h-dvh flex-col justify-center pt-[calc(var(--header-height)+1.5rem)] pb-12 md:pt-[calc(var(--header-height)+2.5rem)] md:pb-20"
      >
        <div className="mx-auto grid w-full max-w-2xl items-start gap-6 lg:max-w-5xl lg:grid-cols-[0.95fr_1.05fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-3">
          <ContactIntro />
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Suspense fallback={<p role="status">Loading the enquiry form…</p>}>
              <ContactForm />
            </Suspense>
          </div>
          <ContactDetails />
        </div>
      </Container>
    </section>
  );
}
