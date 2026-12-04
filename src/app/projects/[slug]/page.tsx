import type { ShippedProject } from "@/data/projects";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PreparedImage } from "@/components/media/prepared-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { createPageMetadata, webPageJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getAdjacentProjects,
  getShippedProject,
  shippedProjects,
} from "@/data/projects";
import { ProductScreenCollage } from "@/components/projects/product-screen-collage";
import { ProjectLink } from "@/components/projects/project-link";
import { projectHeroSizes } from "@/lib/prepared-images";
import { BrowserFrame } from "@/components/projects/browser-frame";
import frameStyles from "@/components/projects/browser-frame.module.css";
import { GrowthChart } from "@/components/projects/growth-chart";
import {
  ProjectsShell,
  ProjectsContainer,
} from "@/components/projects/projects-shell";
import { CTA_NAV } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";
import styles from "./project-story.module.css";
import { ProjectShareBar } from "@/components/projects/project-share-bar";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const projectStoryTitles: Record<string, string> = {
  protronics: "How Protronics made refurbished appliances easier to buy",
  suprabase: "How Suprabase turns learning into proof of skill",
  zentra: "How Zentra brings money into one clear view",
  harbor: "How Harbor brings every franchise location together",
  emori: "How EMORI brings lab-grown diamonds to life",
  "jyoti-sarees": "How Jyoti Sarees brings its collections online",
};

const projectNameColors: Record<string, string> = {
  protronics: "text-[#b4232f]",
  suprabase: "text-[#8b5e3c]",
  zentra: "text-[#2563eb]",
  harbor: "text-[#7c3aed]",
  emori: "text-[#a17b42]",
  "jyoti-sarees": "text-[#18377f]",
};

function StorySection({ title, points, children }: { title: string; points: string[]; children?: ReactNode }) {
  return (
    <section className={styles.storySection}>
      <h2>{title}</h2>
      <ul className={styles.storyPoints}>
        {points.map(point => <li key={point}>{point}</li>)}
      </ul>
      {children}
    </section>
  );
}

export const dynamicParams = false;

function projectSeo(project: ShippedProject) {
  return {
    title: `${project.searchTitle} | Waleion`,
    description: project.searchDescription,
    path: `/projects/${project.slug}`,
    image: `/og/${project.slug}.png`,
  };
}

export function generateStaticParams() {
  return shippedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getShippedProject(slug);
  if (!project) notFound();
  return createPageMetadata(projectSeo(project));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getShippedProject(slug);
  if (!project) notFound();

  const { prev, next, more } = getAdjacentProjects(project.slug);
  const showcase = project.showcaseImage ?? {
    src: project.screenshot,
    alt: `${project.name} on desktop, phone, and tablet`,
  };
  const storyTitle = projectStoryTitles[project.slug] ?? `Inside ${project.name}`;
  const titleParts = storyTitle.split(new RegExp(`(${project.name})`, "gi"));

  return (
    <ProjectsShell variant="hero">
      <JsonLd
        data={webPageJsonLd(projectSeo(project))}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
      <header className="sticky top-0 z-50 border-b border-black/[0.04] bg-[var(--hero-bg)]">
        <ProjectsContainer className="flex h-14 items-center justify-between md:h-16">
          <SmoothAnchor
            href="/work"
            className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-medium text-neutral-950 shadow-sm"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            All projects
          </SmoothAnchor>
          <Link
            href={CTA_NAV.href}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
          >
            {CTA_NAV.label}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </ProjectsContainer>
      </header>

      <ProjectsContainer className="pt-10 md:pt-14">
        <section className="grid items-center gap-8 border-b border-black/10 pb-10 md:grid-cols-2 md:gap-10 md:pb-14">
          <div className="min-w-0">
            <p className="mb-8 flex flex-wrap items-center text-[1rem] font-medium text-neutral-500">
              <span className="rounded-lg bg-neutral-100 px-3 py-2 text-neutral-950">Our Work</span>
              {project.liveUrl ? (
                <>
                  <span className="mx-3 text-neutral-300">/</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
                  >
                    Live site
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </>
              ) : null}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
              Project story
            </p>
            <h1 className="mt-4 text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.04em] text-neutral-950">
              {titleParts.map((part, index) =>
                part.toLowerCase() === project.name.toLowerCase() ? (
                  <span key={`${part}-${index}`} className={projectNameColors[project.slug]}>
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-600">
              {project.promise}
            </p>
          </div>

          <div className={cn(frameStyles.backdrop, "min-w-0 rounded-3xl p-5 sm:p-6")}>
            <BrowserFrame
              src={project.cover}
              priority
              url={project.liveUrl}
              alt={`${project.name} product preview`}
              sizes={projectHeroSizes}
            />
          </div>
        </section>

      </ProjectsContainer>

      <ProjectsContainer className={styles.layout}>
        <aside className={styles.about} aria-label={`About ${project.name}`}>
          <h2 className={styles.label}>About</h2>
          <h3>{project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {project.name} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : project.name}</h3>
          <p>{project.whatItIs}</p>
          <dl>
            <dt className={styles.label}>Industry</dt><dd>{project.industry}</dd>
            <dt className={styles.label}>Audience</dt><dd>{project.whatItsFor}</dd>
          </dl>
        </aside>

        <article className={styles.story} aria-label={`${project.name} project story`}>
          <section>
            <h2>The challenge</h2>
            <p>{project.challenge}</p>
          </section>

          <StorySection title="Our Approach" points={project.approach}>
            <PreparedImage
              src={showcase.src}
              alt={showcase.alt}
              width={1536}
              height={1024}
              sizes="(min-width: 80rem) 680px, (min-width: 64rem) 55vw, 95vw"
              className="block h-auto w-full rounded-2xl"
            />
          </StorySection>

          <StorySection title="Key Features at a Glance" points={project.features}>
            <ProductScreenCollage
              key={project.slug}
              name={project.name}
              brand={project.brand}
              screens={project.screens}
              activeIndex={Math.floor(project.screens.length / 2)}
              preview={showcase.src}
            />
          </StorySection>

          <StorySection title="Results" points={project.results} />

          <GrowthChart
            color={project.brand}
            label={project.growth.metricLabel}
            value={project.growth.metricValue}
            story={project.growth.story}
          />
          {project.founderSpotlight && (
            <figure className={styles.founderSpotlight}>
              <blockquote>“{project.founderSpotlight.quote}”</blockquote>
              <figcaption>
                — {project.founderSpotlight.name}, Founder, {project.name}
              </figcaption>
            </figure>
          )}
          <section className={styles.nextStep}>
            <h2>What’s next?</h2>
            <p>{project.nextStep}</p>
          </section>
        </article>

        <aside className={styles.services} aria-label="Project services and sharing">
          <h2 className={styles.label}>Services offered</h2>
          <ul>{project.services.map(service => <li key={service}>{service}</li>)}</ul>
          <ProjectShareBar
            title={storyTitle}
            url={`${SITE.url.replace(/\/$/, "")}/projects/${project.slug}`}
            previous={{ slug: prev.slug, name: prev.name, cover: prev.cover }}
            next={{ slug: next.slug, name: next.name, cover: next.cover }}
          />
        </aside>
      </ProjectsContainer>

      <ProjectsContainer>
        <section aria-labelledby="more-work-title" className={styles.moreWork}>
          <h2 id="more-work-title" className={styles.label}>More work</h2>
          <ul className={styles.relatedGrid}>
            {[next, more, prev].map((related) => (
              <li key={related.slug}>
                <ProjectLink cover={related.cover} href={`/projects/${related.slug}`} className={styles.relatedCard}>
                  <PreparedImage
                    src={related.cover}
                    width={1536}
                    height={1024}
                    sizes="(min-width: 80rem) 390px, (min-width: 44rem) 31vw, 95vw"
                    alt=""
                    className={styles.relatedImage}
                  />
                  <div className={styles.relatedCaption}>
                    <h3>
                      {related.name}
                      <ArrowUpRight className={styles.relatedArrow} aria-hidden="true" />
                    </h3>
                    <span>{related.industry}</span>
                  </div>
                </ProjectLink>
              </li>
            ))}
          </ul>
        </section>
      </ProjectsContainer>
    </ProjectsShell>
  );
}
