import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { CookiePreferencesButton } from "@/components/privacy/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { PRIVACY_NOTICE_UPDATED } from "@/constants/privacy";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { breadcrumbJsonLd, createPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.privacy);

const sections = [
  {
    id: "scope",
    title: "Introduction",
    body: (
      <>
        <h3>Who handles your information</h3>
        <p>Waleion is a software and digital product studio. This policy explains what happens to your information when you explore our work, send a project brief, book a conversation, or give us meeting feedback. You can contact the studio at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> about any of these activities.</p>
        <h3>Where this policy applies</h3>
        <p>This policy covers visitors to waleion.com and people who contact the studio, including people enquiring on behalf of a business. A client whose product appears in our portfolio operates its own service. If you open that service, its privacy policy explains how it handles your information.</p>
      </>
    ),
  },
  {
    id: "categories",
    title: "Information we collect",
    body: (
      <>
        <h3>Project briefs and correspondence</h3>
        <p>Our contact form asks for your full name, work email, company, phone number, budget range in Indian rupees for +91 or US dollars for other calling codes, and a description of the work. If you email us directly, we receive your address, your message, and any files you choose to attach. For an initial estimate, a description of the business problem and the features you need is usually enough.</p>
        <h3>Bookings and meeting feedback</h3>
        <p>“Book a Call” opens Waleion’s scheduling page on Cal.com. When you book, the contact and scheduling details you enter there help us arrange the meeting. On our separate feedback page, you can submit a rating from one to five stars. Your comments, name, and email are optional. If a meeting link pre-fills your details, you can edit or clear them before submitting.</p>
        <h3>Requests about your data</h3>
        <p>Our privacy request form asks for your name, email, the type of request, and details that help us identify the record. Please leave passwords, payment details, identity documents, and personal information about children out of website forms.</p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "How we use your information",
    body: (
      <>
        <h3>Reviewing and responding to your brief</h3>
        <p>We use your requirements and budget to assess the project and your contact details to follow up. The enquiry form asks for permission to reply. That permission covers the project conversation and does not subscribe you to marketing emails.</p>
        <h3>Understanding how an enquiry reached us</h3>
        <p>Alongside an enquiry, we record the submission page and, when available, the referring page and campaign tags. These details help us identify the source of the enquiry. We also record the form, submission purpose, time, consent status, and privacy policy version so we can identify what a submission related to.</p>
        <h3>Reviewing feedback and requests</h3>
        <p>The studio uses ratings and comments to understand what worked in a meeting and what we could improve. We use privacy request details to find the relevant records, verify the request when necessary, and respond to the person who contacted us.</p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Who handles the information",
    body: (
      <>
        <h3>Website hosting and form delivery</h3>
        <p>Cloudflare delivers this website and runs its form endpoints. Network requests include technical details such as an IP address and browser information. We use the IP address to limit repeated submissions. Google Apps Script receives website submissions and writes them to Google Sheets. Enquiries and meeting feedback go into the studio’s leads records. Privacy requests are recorded separately.</p>
        <h3>Notifications to the studio</h3>
        <p>Resend delivers an internal email when someone sends an enquiry or meeting rating. For an enquiry, the email includes the brief, budget, and contact details so our team can reply. For a rating, it includes the score and any comments or attendee details submitted. A notification therefore creates a copy in the studio’s inbox as well as the record in Sheets.</p>
        <h3>External services and disclosures</h3>
        <p>Scheduling, social profiles, and linked client sites open on services operated by others. Their own policies explain what they collect when you visit. Providers may process information outside your country. We may also disclose information where required by applicable law or a binding legal request.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <h3>Your analytics choice</h3>
        <p>A first-party cookie remembers your choice for up to one year. When Google Analytics is configured, it loads after you accept optional analytics. Google Tag Manager loads the analytics tag. It measures page views, referring sites, service interactions, contact link clicks, enquiry attempts and confirmed enquiries. It receives the page path and title and information about the browser or device. Our analytics code excludes form fields and query strings from the page address it sends. You can decline analytics and still enquire or give feedback.</p>
        <p>To change your choice, open <CookiePreferencesButton /> here or in the footer. Choosing to decline stops future optional analytics on this browser. You can also remove stored cookies through your browser settings.</p>
        <h3>Preventing duplicate meeting ratings</h3>
        <p>The feedback page stores a submission identifier, a completion flag, and an expiry time in your browser. It checks that record for up to 12 hours to recognise a recent submission. The browser record does not contain your written feedback, name, or email.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Security and record retention",
    body: (
      <>
        <h3>How a submission reaches the studio</h3>
        <p>Website forms send information over HTTPS. The server checks the submitted fields and sends accepted submissions to our receiver using a private credential. A public form does not provide access to the leads sheet or let a visitor look up another person’s entry.</p>
        <h3>How long records remain</h3>
        <p>Enquiries, meeting feedback, and privacy requests remain in the studio’s spreadsheets until manually deleted. Email notifications and subsequent correspondence are separate records. If you want an enquiry removed, identify the original email address and approximate date so we can check both the sheet and the related messages. A contractual or legal obligation may require us to retain particular records.</p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your choices and requests",
    body: (
      <>
        <h3>Access, correction, deletion, or withdrawal</h3>
        <p>You can ask what personal information we hold, tell us what needs correcting, request deletion, withdraw permission for further contact, or raise a concern. Use the <Link href="/privacy/data-rights">privacy request form</Link> or email the studio. For example, if your contact number has changed, identify the original enquiry and tell us which detail to update.</p>
        <h3>Verification and follow-up</h3>
        <p>Where possible, use the address associated with your original message. We may ask for enough information to verify your identity or the authority of someone acting for you before releasing or changing a record. We review each request in light of the information we hold and the law that applies.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact and revisions",
    body: (
      <>
        <h3>Contacting Waleion</h3>
        <p>For a question about a particular use of your information, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Mention whether it concerns the website, a booking, an enquiry, or a meeting rating so we can find the right record.</p>
        <h3>Changes to this policy</h3>
        <p>We update this page and its revision date when the practices described here change. The policy version recorded with a submission identifies the text in effect at the time. Our <Link href="/terms">Terms of Service</Link> explain the conditions for using the website and how a separate project agreement begins.</p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.privacy)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }])} />
      <LegalDocument title="Privacy Policy" currentPolicy="/privacy" updated={PRIVACY_NOTICE_UPDATED} sections={sections} />
    </>
  );
}
