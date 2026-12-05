import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { PreparedImage } from "@/components/media/prepared-image";
import { servicePages } from "@/data/service-guides";
import { breadcrumbJsonLd, createPageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";
import styles from "./service.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return servicePages.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return createPageMetadata((await getService(props)).seo);
}

export default async function ServicePage(props: Props) {
  const service = await getService(props);
  const related = servicePages.find(item => item.slug === service.related)!;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Our services", path: "/#services" }, { name: service.title, path: service.path }];
  return (
    <article className={`container-wide ${styles.page}`}>
      <JsonLd data={webPageJsonLd(service.seo)} />
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        {crumbs.map((crumb, i) => i === crumbs.length - 1
          ? <span key={crumb.path} aria-current="page">{crumb.name}</span>
          : <Link key={crumb.path} href={crumb.path}>{crumb.name}</Link>)}
      </nav>
      <header className={styles.hero}>
        <div>
          <h1>{service.title}</h1>
          <p>{service.overview}</p>
          <Link className={styles.cta} href="/contact">{service.scope.cta} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
        <figure aria-hidden="true">
          <PreparedImage src={service.images[1]} alt="" fit="contain" sizes="(max-width: 704px) 88vw, (max-width: 1280px) 40vw, 540px" priority />
        </figure>
      </header>
      <div className={styles.columns}>
        <section><h2>Problems we solve</h2><ul>{service.problems.map(text => <li key={text}>{text}</li>)}</ul></section>
        <section><h2>What we deliver</h2><ul>{service.deliverables.map(text => <li key={text}>{text}</li>)}</ul></section>
      </div>
      <div className={styles.columns}>
        <section><h2>Development approach</h2><p>{service.approach}</p><h3>{service.scope.heading}</h3><p>{service.scope.advice}</p>{service.technologies.length > 0 && <><h3>Tools we work with</h3><p>{service.technologies.join(" · ")}</p></>}</section>
        <section><h2>In practice</h2><p>{service.useCase}</p>{service.example && <Link href={service.example.href}>{service.example.label}</Link>}</section>
      </div>
      <section className={styles.questions}><h2>Common questions</h2>
        {service.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
      <nav aria-label="Related resources" className={styles.links}>
        <Link href={related.path}>{related.title}</Link>
        <Link href="/industries">Explore software by industry</Link>
      </nav>
    </article>
  );
}
