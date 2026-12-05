import Link from "next/link";
import { ArrowUpRight, CalendarDays, Plus } from "lucide-react";
import { CTA_NAV } from "@/constants/navigation";
import styles from "@/app/services/[slug]/service.module.css";

export function ProjectEnquiry({ questions }: { questions: [string, string][] }) {
  return (
    <>
      <section id="faq" className={`${styles.story} ${styles.faq}`} aria-labelledby="faq-heading">
        <div>
          <div className={styles.kicker}>FAQs</div>
          <h2 id="faq-heading">Questions, <em>answered</em></h2>
          <Link href="/contact" className={styles.contactLink}>
            Ask us a question <ArrowUpRight aria-hidden size={16} />
          </Link>
        </div>
        <div className={styles.answers}>
          {questions.map(([question, answer]) => (
            <details key={question} name="service-faq">
              <summary>{question}<span aria-hidden="true"><Plus size={17} /></span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="start" className={styles.closing} aria-labelledby="project-heading">
        <h2 id="project-heading">Let’s talk about your project.</h2>
        <p>Bring us the idea and the problem you want to solve. We’ll help you work out what to build first.</p>
        <div className={styles.closingActions}>
          <a href={CTA_NAV.href}>Book a discovery call <CalendarDays aria-hidden size={16} /></a>
          <Link href="/contact">Message Waleion <ArrowUpRight aria-hidden size={16} /></Link>
        </div>
      </section>
    </>
  );
}
