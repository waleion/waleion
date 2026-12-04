import { PAGE_SEO } from "@/constants/seo";
import { ProjectLink } from "@/components/projects/project-link";
import { ArrowUpRight } from "lucide-react";
import styles from "./work.module.css";
import { BrowserFrame } from "@/components/projects/browser-frame";
import { JsonLd } from "@/components/seo/json-ld";
import { shippedProjects } from "@/data/projects";
import {
  breadcrumbJsonLd,
  createPageMetadata,
  webPageJsonLd,
} from "@/lib/seo";

export const metadata = createPageMetadata(PAGE_SEO.work);

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({ ...PAGE_SEO.work, type: "CollectionPage" })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      <section className={`container-wide ${styles.page}`} aria-labelledby="work-title">
        <header className={styles.intro}>
          <h1 id="work-title">Selected work</h1>
          <p>Explore the products we’ve built across commerce, finance, learning, and franchise operations.</p>
        </header>

        <ul className={styles.gallery}>
          {shippedProjects.map((project, index) => (
            <li key={project.slug}>
              <ProjectLink
                cover={project.cover}
                href={`/projects/${project.slug}`}
                className={styles.card}
                aria-label={`View ${project.name} project`}
              >
                <div className={styles.preview}>
                  <div className={styles.previewWindow}>
                    <BrowserFrame
                      src={project.cover}
                      priority={index === 0}
                      url={project.liveUrl}
                      alt={`${project.name} product preview`}
                    />
                  </div>
                  <span className={styles.projectAction} aria-hidden="true">
                    View project <ArrowUpRight size={15} />
                  </span>
                </div>
                <div className={styles.caption}>
                  <h2>{project.name}</h2>
                  <p>{project.galleryCaption}</p>
                </div>
              </ProjectLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
