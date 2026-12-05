import type { ReactNode } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { Container } from "@/components/layout/container";
import styles from "./legal-document.module.css";

const policies = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

type LegalDocumentProps = {
  title: string;
  currentPolicy?: (typeof policies)[number]["href"];
  updated?: string;
  summary?: string;
  sections: { id: string; title: string; body: ReactNode }[];
};

export function LegalDocument({ title, currentPolicy, updated, summary, sections }: LegalDocumentProps) {
  return (
    <Container className={styles.document}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Legal</p>
        <h1>{title}</h1>
        {updated && (
          <p className={styles.date}>
            Last updated{" "}
            <time dateTime={updated}>
              {new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" })
                .format(new Date(`${updated}T00:00:00Z`))}
            </time>
          </p>
        )}
        {summary && <p className={styles.summary}>{summary}</p>}
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav aria-label="Policies">
            <h2 className={styles.navTitle}>Policies</h2>
            <ul className={styles.policies}>
              {policies.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} aria-current={currentPolicy === href ? "page" : undefined}>
                    <FileText size={16} strokeWidth={1.6} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <details className={styles.index}>
            <summary>On this page</summary>
            <nav aria-label="On this page">
              <ul>
                {sections.map(section => (
                  <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                ))}
              </ul>
            </nav>
          </details>
        </aside>

        <article className={styles.article} aria-label={title}>
          {sections.map(section => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
              <h2 id={`${section.id}-heading`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </Container>
  );
}
