import type { CaseStudy } from "@/data/work";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata, webPageJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudies, getCaseStudy } from "@/data/work";
import serviceStyles from "@/app/services/[slug]/service.module.css";
import styles from "./case-study.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

function projectSeo(project: CaseStudy) {
  return {
    title: `${project.name} Case Study | Waleion`,
    description: project.overview,
    path: `/work/${project.id}`,
  };
}

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();
  return createPageMetadata(projectSeo(project));
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const stages = [
    { title: "Research & discovery", body: project.research },
    { title: "Design", body: project.design },
    { title: "Development", body: project.development },
  ];

  return (
    <article className={`container-wide ${styles.page}`}>
      <JsonLd data={webPageJsonLd(projectSeo(project))} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.name, path: project.href },
      ])} />

      <Link href="/work" className={styles.back}><ArrowLeft size={16} aria-hidden /> All work</Link>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.label}>{project.industry} case study</p>
          <h1>{project.name}</h1>
          <p className={styles.lead}>{project.overview}</p>
          <Link className={serviceStyles.cta} href="/contact">Start a similar project <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
        <section className={styles.brief} aria-labelledby="brief-title">
          <h2 id="brief-title" className={styles.label}>Project brief</h2>
          <p className={styles.client}>{project.clientType}</p>
          <dl className={styles.facts}>
            <div><dt>Duration</dt><dd>{project.duration}</dd></div>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
          </dl>
          <h3 className={styles.label}>Services</h3>
          <ul className={styles.tags}>{project.services.map(service => <li key={service}>{service}</li>)}</ul>
        </section>
      </header>

      <div className={styles.pair}>
        <section><h2>The challenge</h2><p>{project.challenge}</p></section>
        <section><h2>What we built</h2><p>{project.solution}</p></section>
      </div>

      <section className={styles.approach} aria-labelledby="approach-title">
        <h2 id="approach-title">Our approach</h2>
        <ol>{stages.map(stage => (
          <li key={stage.title}><h3>{stage.title}</h3><p>{stage.body}</p></li>
        ))}</ol>
      </section>

      <div className={styles.pair}>
        <section>
          <h2>Key features</h2>
          <ul className={styles.checks}>{project.features.map(feature => <li key={feature}><Check size={16} aria-hidden />{feature}</li>)}</ul>
        </section>
        <section><h2>Technology stack</h2><ul className={styles.tags}>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul></section>
      </div>

      <div className={styles.pair}>
        <section><h2>Business results</h2><ul className={styles.bullets}>{project.results.map(text => <li key={text}>{text}</li>)}</ul></section>
        <section><h2>Lessons learned</h2><ul className={styles.bullets}>{project.lessons.map(text => <li key={text}>{text}</li>)}</ul></section>
      </div>

      <section className={serviceStyles.closing} aria-labelledby="enquiry-title">
        <h2 id="enquiry-title">Have a similar project in mind?</h2>
        <div className={serviceStyles.closingActions}>
          <Link href="/contact">Discuss your project <ArrowUpRight size={16} aria-hidden /></Link>
          <Link href={project.relatedService.path}>{project.relatedService.label} <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </article>
  );
}
