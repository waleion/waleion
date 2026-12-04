import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { CookiePreferencesButton } from "@/components/privacy/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { PRIVACY_NOTICE_VERSION } from "@/constants/privacy";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { breadcrumbJsonLd, createPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.privacy);

const sections = [
  {
    id: "scope",
    title: "Who this notice covers",
    body: (
      <p>
        Waleion is a software and digital product studio. This notice explains how we handle
        information when you visit our website, discuss a project with us, or make a privacy
        request. If you follow a case study to a client’s website, that organisation’s privacy
        notice applies there.
      </p>
    ),
  },
  {
    id: "categories",
    title: "Information you share",
    body: (
      <>
        <p>
          <strong>Project enquiries.</strong> We ask for your name, work email, company name, phone number,
          project budget range, and a short project description so we can review and respond to your enquiry.
          If you email us directly, we receive your email address and the contents of your message.
        </p>
        <p>
          <strong>Meeting feedback.</strong> We use your rating and any comments to improve our meetings. Sharing your name or email is optional.
        </p>
        <p>
          <strong>Privacy requests.</strong> We ask for your name, email, the type of request,
          and enough detail to identify the information involved. Please leave passwords,
          payment details, identity documents, and children’s personal information out of these forms.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "How we use your information",
    body: (
      <>
        <p>
          We use enquiry details to assess your brief, answer your questions, and follow up on
          the project you described. Your permission covers that conversation. Sending an enquiry
          does not subscribe you to marketing emails.
        </p>
        <p>
          We record the page where you submitted your enquiry and, when available, the referring
          page and campaign details. These tell us how the enquiry reached us. With each form
          submission, we record what you agreed to, when you agreed, and which notice you saw.
        </p>
        <p>
          We use the details in a privacy request to locate the relevant records, verify the
          request when needed, and respond to you.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Services that handle information",
    body: (
      <p>
        Our website uses Google Apps Script and Google Sheets to receive and organise form
        submissions. Resend sends our team an email with the contact details and message from each project enquiry. Meeting ratings and feedback are also stored in the Leads sheet and emailed to our team.
        Our hosting and network providers
        may process technical information, such as an IP address and browser details, to deliver
        the site and protect it from misuse. We also use IP addresses to limit repeated form submissions.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and your preferences",
    body: (
      <p>
        A first-party cookie remembers your choice for up to one year. You can change it at
        any time through <CookiePreferencesButton />. If you accept optional analytics and the service is enabled, Google Analytics receives
        page visits and device information to help us understand how visitors use the site.
        You can withdraw that choice here. We do not send enquiry form fields to Google Analytics.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long records are kept",
    body: (
      <p>
        Enquiries and privacy requests remain in Google Sheets until they are deleted manually.
        If you would like us to locate
        or delete a particular message, use the email address you submitted it with and tell us
        which enquiry or request it concerns.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your choices and requests",
    body: (
      <>
        <p>
          You can ask what information we hold about you, request a correction or deletion,
          withdraw consent, or raise a concern. Use our{" "}
          <Link href="/privacy/data-rights">privacy request form</Link> and select the option
          that fits. If someone is acting on your behalf, we may ask for confirmation of their authority.
        </p>
        <p>
          The team reviews requests individually and may ask you to confirm your identity before
          sharing or changing a record. Where the law requires us to keep information, that may
          affect what we can delete.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Questions and updates",
    body: (
      <p>
        For questions about this notice or help with a request, write to{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. When our practices change, we update
        this page and its revision date. Our <Link href="/terms">Terms of Use</Link> explain
        the conditions for using the website.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.privacy)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy Notice", path: "/privacy" }])} />
      <LegalDocument
        title="Privacy Notice"
        updated={PRIVACY_NOTICE_VERSION}
        summary="When you share a project brief, we use it to discuss your project. Here’s what we collect, how we handle it, and how you can ask us to change or delete it."
        sections={sections}
      />
    </>
  );
}
