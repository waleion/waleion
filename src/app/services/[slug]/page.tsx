import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { PreparedImage } from "@/components/media/prepared-image";
import { servicePages } from "@/data/service-guides";
import { breadcrumbJsonLd, createPageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";
import { ServiceStory } from "./service-story";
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
  const crumbs = [{ name: "Home", path: "/" }, { name: "Our services", path: "/#services" }, { name: service.title, path: service.path }];
  return (
    <article className={`container-wide ${styles.page}`}>
      <JsonLd data={webPageJsonLd(service.seo)} />
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <header className={styles.hero}>
        <div>
          <h1>{service.title}</h1>
          <p>{service.overview}</p>
          <Link className={styles.cta} href="/contact">{service.scope.cta} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
        <figure>
          <PreparedImage src={service.images[1]} alt={service.imageAlts[1]} fill fit="contain" sizes="(max-width: 704px) 94vw, (max-width: 1280px) 46vw, 590px" priority />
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
      <ServiceStory questions={service.questions} />
      <nav aria-label="More services" className={styles.moreServices}>
        <div className={styles.kicker}>More services</div>
        <div className={styles.servicePills}>
          {servicePages.filter(item => item.slug !== service.slug).map(item =>
            <Link key={item.slug} href={item.path}>{item.label}<ArrowUpRight size={14} aria-hidden /></Link>
          )}
          <Link href="/industries">Explore software by industry <ArrowUpRight size={14} aria-hidden /></Link>
        </div>
      </nav>
    </article>
  );
}
