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
    title: "Introduction",
    body: (
      <>
        <h3>Using Waleion’s website</h3>
        <p>These terms apply when you browse waleion.com, view a case study, download brand material, or use a website form. By using the site, you agree to these terms. The <Link href="/privacy">Privacy Policy</Link> explains how the studio handles information you share during those activities.</p>
        <h3>Acting for a business</h3>
        <p>You must be able to enter into a binding agreement to use the site. If you use it on behalf of a business or another organisation, you confirm that you have authority to act for that organisation.</p>
      </>
    ),
  },
  {
    id: "inquiries",
    title: "Enquiries, meetings, and project agreements",
    body: (
      <>
        <h3>Sending a brief or booking a call</h3>
        <p>Use the <Link href="/contact">contact form</Link> to outline the problem, the product you have in mind, and your budget. The “Book a Call” link lets you choose a meeting time through Cal.com. Both are ways to discuss a possible engagement. The budget range you select helps us assess fit. It does not set a fee, authorise payment, or reserve a delivery date. We may decline an enquiry.</p>
        <h3>How a paid engagement begins</h3>
        <p>A paid engagement begins when both parties sign a proposal, statement of work, or other written agreement. That agreement sets the deliverables, fees, timetable, confidentiality obligations, and ownership of the work. An initial estimate may change as we learn more about integrations, data migration, design requirements, or the systems your team already uses.</p>
        <h3>Sharing confidential material</h3>
        <p>For an initial conversation, describe what your team needs to achieve. If the discussion requires proprietary source code, customer records, or commercially sensitive documents, arrange a confidentiality agreement with the studio before sharing them.</p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Responsible use",
    body: (
      <>
        <h3>Information you submit</h3>
        <p>Provide accurate contact details and share only material you have permission to disclose. The meeting feedback form is for comments about your experience with the studio. Keep passwords, private keys, payment details, and government identification numbers out of enquiries and feedback.</p>
        <h3>Protecting access for other visitors</h3>
        <p>You must not send unlawful or misleading content, introduce malicious software, attempt unauthorised access, or disrupt the availability of the site or its forms. Systematic extraction of site content or harvesting contact details requires prior written permission. We may restrict access if we reasonably believe someone is misusing the site.</p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Website content and portfolio work",
    body: (
      <>
        <h3>Ownership and permitted use</h3>
        <p>Waleion or its licensors own the site’s original design, text, illustrations, and other original materials. Client names, logos, and product screens belong to their respective owners. You may browse the site and share links to our work. Copying, adapting, selling, or redistributing materials requires written permission from the rights holder, except where applicable law permits the use.</p>
        <h3>Brand assets and project deliverables</h3>
        <p>If you want to use a Waleion mark in a publication, campaign, or partner listing, contact us with the asset and its proposed use. We can help you identify the appropriate version and permissions. Ownership and licensing of software or design delivered to a client are determined by that client’s signed project agreement.</p>
      </>
    ),
  },
  {
    id: "no-reliance",
    title: "Case studies and external services",
    body: (
      <>
        <h3>Reading a case study</h3>
        <p>Our portfolio describes particular projects, design decisions, and technical approaches. Figures and examples may be historical or illustrative. Complexity, client inputs, and operating conditions vary between projects. A published outcome or timeframe is not a promise of the same result for another business.</p>
        <h3>Following an external link</h3>
        <p>Booking pages, social profiles, and client websites are operated by third parties. When you follow a link, the operator controls that service’s content, availability, terms, and privacy practices.</p>
      </>
    ),
  },
  {
    id: "limitation",
    title: "Availability and liability",
    body: (
      <>
        <h3>Availability of the website</h3>
        <p>We provide the website as available. To the extent permitted by law, we disclaim express and implied warranties, including warranties of merchantability, fitness for a particular purpose, title, and non-infringement. We cannot guarantee uninterrupted access, error-free operation, or that every item of information is current.</p>
        <h3>Limits for website use</h3>
        <p>To the extent permitted by law, Waleion, its principals, contractors, and suppliers exclude liability for indirect, incidental, special, consequential, exemplary, or punitive damages, and for loss of profit, revenue, data, goodwill, or business opportunity arising from use of the site or inability to use it. Total liability for website use is limited to US$100 or its equivalent in local currency. Mandatory legal protections still apply. Liability for paid services is governed by the relevant project agreement.</p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Claims arising from misuse",
    body: (
      <>
        <h3>Responsibility for claims</h3>
        <p>You agree to defend and indemnify Waleion, its principals, and contractors against claims, losses, damages, and expenses, including reasonable legal fees, arising from your misuse of the site, breach of these terms, or infringement of another party’s rights through material you submit.</p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    body: (
      <>
        <h3>Applicable law and jurisdiction</h3>
        <p>Indian law governs these terms, without regard to conflict-of-law rules. The courts of India have exclusive jurisdiction over disputes about the website, subject to any mandatory consumer protections that apply to you.</p>
        <h3>If a provision cannot be enforced</h3>
        <p>If a provision is unenforceable, the remaining provisions continue to apply. A delay in enforcing a right does not waive it.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact and revisions",
    body: (
      <>
        <h3>Questions and permission requests</h3>
        <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with questions about these terms. For permission to reuse material, include the page link, the material you want to use, and where it would appear.</p>
        <h3>Updates to these terms</h3>
        <p>We may revise these terms as the website changes. The date at the top of this page identifies the current text. Continued use after a revision takes effect constitutes acceptance where permitted by law.</p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.terms)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms of Service", path: "/terms" }])} />
      <LegalDocument title="Terms of Service" currentPolicy="/terms" updated="2026-12-05" sections={sections} />
    </>
  );
}
