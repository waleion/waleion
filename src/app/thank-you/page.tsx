import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { PAGE_SEO } from "@/constants/seo";
import { createPageMetadata } from "@/lib/seo";
import styles from "./thank-you.module.css";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.thankYou);

export default function ThankYouPage() {
  return (
    <section className={styles.page} aria-labelledby="thank-you-title">
      <div className={styles.content}>
        <div className={styles.envelope} aria-hidden="true">
          <div className={styles.flap} />
          <div className={styles.letter}><BrandLogo alt="" size={31} /></div>
          <div className={styles.pocket} />
          <span className={styles.seal}><Check size={22} strokeWidth={2.4} /></span>
        </div>
        <h1 id="thank-you-title" className={styles.title}>Thank you.</h1>
        <p className={styles.message}>
          We’ve received your message. Our team usually replies by email within one business day.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>Back to home</Link>
          <Link href="/work" className={styles.secondary}>
            Explore our work <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
