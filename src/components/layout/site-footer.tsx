import type { ReactNode } from "react";
import { BrandSignature } from "@/components/brand/brand-logo";
import { Container } from "@/components/layout/container";
import { SmoothAnchor } from "@/components/navigation/smooth-anchor";
import { CookiePreferencesButton } from "@/components/privacy/cookie-consent";
import { FOOTER_NAV, MAIN_NAV, type NavLink } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import styles from "./site-footer.module.css";

const pages = [{ label: "Home", href: "/" }, ...MAIN_NAV];
const connect = [
  { label: "Email", href: `mailto:${SITE.email}` },
  { label: "LinkedIn", href: SITE.linkedin },
  ...FOOTER_NAV.legal,
];

function LinkColumn({
  title,
  links,
  children,
}: {
  title: string;
  links: readonly NavLink[];
  children?: ReactNode;
}) {
  return (
    <nav aria-label={`Footer ${title}`}>
      <h2 className={styles.heading}>{title}</h2>
      <ul className={styles.links}>
        {links.map(({ label, href }) => (
          <li key={href}>
            {href.startsWith("/") ? (
              <SmoothAnchor href={href}>{label}</SmoothAnchor>
            ) : (
              <a href={href}>{label}</a>
            )}
          </li>
        ))}
        {children}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <Container size="wide" className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.studio}>
            <SmoothAnchor href="/#home" aria-label="Waleion home" className={styles.wordmark}>
              <BrandSignature />
            </SmoothAnchor>
            <p className={styles.tagline}>
              Creating refined product experiences with clarity, intention, and thoughtful execution.
            </p>
          </div>
          <LinkColumn title="Pages" links={pages} />
          <LinkColumn title="Work" links={FOOTER_NAV.work} />
          <LinkColumn title="Connect" links={connect}>
            <li><CookiePreferencesButton /></li>
          </LinkColumn>
        </div>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
        </p>
      </Container>
      <div className={styles.landscape} aria-hidden="true" />
    </footer>
  );
}
