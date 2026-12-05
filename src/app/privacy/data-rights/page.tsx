import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LegalDocument } from "@/components/layout/legal-document";
import { DataRightsForm } from "@/components/sections/data-rights-form";
import { JsonLd } from "@/components/seo/json-ld";
import { PAGE_SEO } from "@/constants/seo";
import { SITE } from "@/constants/site";
import { breadcrumbJsonLd, createPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.dataRights);

export default function DataRightsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(PAGE_SEO.dataRights)} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Data rights request", path: "/privacy/data-rights" },
      ])} />
      <LegalDocument
        title="Data rights request"
        summary="Ask about information you’ve shared with Waleion, request a correction or deletion, withdraw consent, or raise a privacy concern."
        sections={[
          {
            id: "how-this-works",
            title: "Before you start",
            body: (
              <p>
                Use the email address from your original enquiry and give us enough detail to
                find it. We may contact you to verify your identity. You can also email{" "}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Our{" "}
                <Link href="/privacy">Privacy Policy</Link> explains how we handle your request.
              </p>
            ),
          },
          {
            id: "request-form",
            title: "Your request",
            body: (
              <Suspense fallback={<p role="status">Loading the request form…</p>}>
                <DataRightsForm />
              </Suspense>
            ),
          },
        ]}
      />
    </>
  );
}
