import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, CircleCheck, Flag } from "lucide-react";
import { shippedProjects } from "@/data/projects";
import { ProjectEnquiry } from "@/components/sections/project-enquiry";
import { StoryMarquee } from "./story-marquee";
import styles from "./service.module.css";

const steps = [
  { title: "Share your idea", description: "Tell us who you’re building for and what they need to do." },
  { title: "Shape the plan", description: "Review the first designs with us and choose what to build first." },
  { title: "Build and launch", description: "Try the product with your team and refine it together before launch." },
];

const projectNotes: Record<string, string> = {
  protronics: "Waleion put warranty and inspection details beside each appliance so buyers can compare models before they enquire.",
  suprabase: "Waleion built a coding platform where learners work through projects with an AI mentor and share verifiable credentials.",
  zentra: "Waleion brought balances, spending and savings goals into one dashboard where people can drill down to a single transaction.",
  harbor: "Waleion gave store teams a shared place to track stock requests and tasks, with a network-wide view for head office.",
  emori: "Waleion brought investment details, store locations and franchise enquiries together on one page for prospective partners.",
  "jyoti-sarees": "Waleion connected the saree catalogue to WhatsApp so a shopper can ask the store about the exact piece she is viewing.",
};

function ProcessIllustration({ step }: { step: number }) {
  if (step === 0) return (
    <div className={`${styles.scene} ${styles.discovery}`} aria-hidden="true">
      <div className={styles.note}><small>Your idea</small><strong>Can we make this easier for our customers?</strong></div>
      <div className={styles.reply}><small>Waleion</small><strong>Let’s walk through it together.</strong></div>
      <div className={styles.appointment}><CalendarDays size={21} /><span><b>Discovery call</b><small>30 minutes</small></span></div>
    </div>
  );
  if (step === 1) return (
    <div className={`${styles.scene} ${styles.planning}`} aria-hidden="true">
      <div className={styles.plan}><b>Project plan</b>{["Scope defined", "Prototype reviewed", "Milestones agreed"].map(text => <div key={text}><Check size={14} />{text}</div>)}</div>
      <div className={styles.schedule}><b>Roadmap</b>{["Design", "Build", "Launch"].map(label => <div key={label}><span>{label}</span><i /></div>)}</div>
    </div>
  );
  return (
    <div className={`${styles.scene} ${styles.launch}`} aria-hidden="true">
      <div className={styles.phone}><i /><small>Release preview</small><b>Ready for<br />launch.</b><span><Check size={14} /> Design reviewed</span><span><Check size={14} /> Flows tested</span></div>
      <div className={styles.release}><Flag size={17} /><b>Launch checklist</b><span><CircleCheck size={14} /> Release approved</span></div>
    </div>
  );
}

export function ServiceStory({ questions }: { questions: [string, string][] }) {
  return (
    <>
      <section className={styles.story} aria-labelledby="process-heading">
        <div className={styles.kicker}>The process</div>
        <h2 id="process-heading">Three steps from <em>idea to launch</em></h2>
        <ol className={styles.steps}>
          {steps.map((step, i) => <li key={step.title}>
            <ProcessIllustration step={i} />
            <span className={styles.stepNumber}>Step {i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>)}
        </ol>
      </section>
      <section className={styles.story} aria-labelledby="client-heading">
        <StoryMarquee>
          {[false, true].map(duplicate => (
            <div className={styles.quoteGroup} key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {shippedProjects.map(({ slug, name, subtitle, founderSpotlight }) => (
                <figure key={slug}>
                  <div>
                    {founderSpotlight && <blockquote>“{founderSpotlight.quote}”</blockquote>}
                    <p className={founderSpotlight ? styles.quoteContext : styles.projectNote}>{projectNotes[slug]}</p>
                  </div>
                  <figcaption>
                    <span className={styles.initial} aria-hidden="true">{(founderSpotlight?.name ?? name)[0]}</span>
                    <span><strong>{founderSpotlight?.name ?? name}</strong><Link href={`/projects/${slug}`} tabIndex={duplicate ? -1 : undefined}>
                      {founderSpotlight ? `Founder, ${name}` : subtitle} <ArrowUpRight size={13} aria-hidden />
                    </Link></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </StoryMarquee>
      </section>
      <ProjectEnquiry questions={questions} />
    </>
  );
}
