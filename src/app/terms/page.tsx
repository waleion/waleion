import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { JsonLd } from "@/components/seo/json-ld";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { breadcrumbJsonLd, createPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.terms);

const sections = [
  {
    id: "agreement",
    title: "Using this website",
    body: (
      <p>
        These terms govern your use of Waleion’s website, including our portfolio and enquiry
        forms. By using the site, you agree to them. You must be able to enter into a binding
        agreement. If you use the site on behalf of an organisation, you confirm that you have
        authority to act for it.
      </p>
    ),
  },
  {
    id: "inquiries",
    title: "Enquiries and project agreements",
    body: (
      <>
        <p>
          You can use our <Link href="/contact">contact form</Link> to discuss an idea or request a
          proposal. An enquiry starts a conversation. A paid engagement begins only when both
          parties sign a proposal, statement of work, or other written agreement. We may decline an enquiry.
        </p>
        <p>
          Early estimates and recommendations are provisional. The signed agreement sets the
          scope, fees, delivery dates, confidentiality obligations, and ownership of deliverables.
          If your brief contains confidential material, arrange a confidentiality agreement before
          sharing it.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>By using the site, you agree to follow these requirements.</p>
        <ul>
          <li>Submit material you have permission to share and identify yourself accurately.</li>
          <li>Keep passwords, payment details, and government identification numbers out of enquiries.</li>
          <li>Refrain from sending unlawful or misleading content, introducing malware, disrupting the site, or attempting unauthorised access.</li>
          <li>Obtain written permission before systematically extracting site content or harvesting contact details.</li>
        </ul>
        <p>
          We may restrict access if we reasonably believe someone is misusing the site.
          Our <Link href="/privacy">Privacy Notice</Link> explains how we handle personal information.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Ownership and portfolio work",
    body: (
      <>
        <p>
          Waleion or its licensors own the website’s design, text, graphics, and other original
          materials. Client names, logos, and product screens belong to their respective owners.
          Featuring a client’s work in our portfolio gives visitors no ownership of those materials.
        </p>
        <p>
          You may browse the site and share links to our work. Copying, adapting, selling, or
          redistributing its contents requires written permission from the rights holder, except
          where applicable law permits the use.
        </p>
      </>
    ),
  },
  {
    id: "no-reliance",
    title: "Case studies and external links",
    body: (
      <p>
        Our case studies describe particular projects. Figures and examples are historical or
        illustrative, and outcomes depend on each project’s circumstances. Site content is general
        information. Links to client sites and other services are provided for convenience. Their
        operators control their content, terms, and privacy practices.
      </p>
    ),
  },
  {
    id: "limitation",
    title: "Availability and liability",
    body: (
      <>
        <p>
          We provide the website as available. To the extent permitted by law, we disclaim express
          and implied warranties, including warranties of merchantability, fitness for a particular
          purpose, title, and non-infringement. We cannot guarantee uninterrupted access, error-free
          operation, or that every item of information is current.
        </p>
        <p>
          To the extent permitted by law, Waleion, its principals, contractors, and suppliers
          exclude liability for indirect, incidental, special, consequential, exemplary, or punitive
          damages, and for loss of profit, revenue, data, goodwill, or business opportunity arising
          from use of the site or inability to use it. Total liability for website use is limited
          to US$100 or its equivalent in local currency. Mandatory legal protections still apply.
          Liability for paid services is governed by the relevant project agreement.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Claims arising from misuse",
    body: (
      <p>
        You agree to defend and indemnify Waleion, its principals, and contractors against claims,
        losses, damages, and expenses, including reasonable legal fees, arising from your misuse of
        the site, breach of these terms, or infringement of another party’s rights through material
        you submit.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    body: (
      <p>
        Indian law governs these terms, without regard to conflict-of-law rules. The courts of
        India have exclusive jurisdiction over disputes about the website, subject to any mandatory
        consumer protections that apply to you. If a provision is unenforceable, the remaining
        provisions continue to apply. A delay in enforcing a right does not waive it.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms as the website changes. The revision date identifies the current
        text. Continued use after a revision takes effect constitutes acceptance where permitted by
        law. For questions about these terms or permission to reuse material, email{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.terms)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms" }])} />
      <LegalDocument
        title="Terms of Use"
        updated="2026-12-04"
        summary="These terms explain how you can use our website and portfolio, what happens when you send a project enquiry, and when a client agreement takes effect."
        sections={sections}
      />
    </>
  );
}
