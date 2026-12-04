import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import styles from "./legal-document.module.css";

type Section = {
  id: string;
  title: string;
  body: ReactNode;
};

type LegalDocumentProps = {
  title: string;
  updated?: string;
  summary: string;
  sections: Section[];
};

export function LegalDocument({ title, updated, summary, sections }: LegalDocumentProps) {
  const index = (
    <ul>
      {sections.map(({ id, title: heading }) => (
        <li key={id}><a href={`#${id}`}>{heading}</a></li>
      ))}
    </ul>
  );

  return (
    <Container className={styles.document}>
      <header className={styles.header}>
        <h1>{title}</h1>
        <p>{summary}</p>
        {updated && (
          <p className={styles.date}>
            Last updated{" "}
            <time dateTime={updated}>
              {new Intl.DateTimeFormat("en-GB", {
                dateStyle: "long",
                timeZone: "UTC",
              }).format(new Date(`${updated}T00:00:00Z`))}
            </time>
          </p>
        )}
      </header>

      <div className={styles.layout}>
        <nav aria-label="On this page" className={styles.index}>
          <div className={styles.desktopIndex}>
            <p>On this page</p>
            {index}
          </div>
          <details className={styles.mobileIndex}>
            <summary>On this page</summary>
            {index}
          </details>
        </nav>
        <article className={styles.article} aria-label={title}>
          {sections.map(({ id, title: heading, body }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <h2 id={`${id}-heading`}>{heading}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
    </Container>
  );
}
