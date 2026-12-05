"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/constants/site";
import { DATA_RIGHTS_TYPES } from "@/constants/privacy";
import {
  ConsentCheckbox,
  NoticeVersionNote,
  PrivacyNoticeLink,
} from "@/components/privacy/consent-checkbox";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-11 rounded-2xl border-black/[0.08] bg-white px-3.5 text-sm shadow-none focus-visible:border-neutral-400 focus-visible:ring-neutral-400/20 dark:border-white/12 dark:bg-white/[0.04]";

export function DataRightsForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [page, setPage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setError(params.get("error"));
    setSent(params.get("sent") === "1");
    setPage(window.location.href.split("?")[0] || "");
  }, []);

  useEffect(() => {
    const restore = () => setPending(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  if (sent) {
    return (
      <div className="space-y-4 rounded-[1.5rem] border border-black/[0.06] bg-white/90 p-6 dark:border-white/10 dark:bg-white/[0.06]">
        <p className="text-[15px] font-semibold tracking-tight text-foreground">
          Request received
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We’ve received your request. If we need more information to identify your
          records, we’ll contact you at the email address you provided.
        </p>
        <p className="text-[0.875rem] leading-relaxed text-muted-foreground">
          You can also write to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-foreground/80 underline-offset-2 hover:underline"
          >
            {SITE.email}
          </a>{" "}
          if you have a follow-up.
        </p>
        <Link
          href="/privacy"
          className="inline-flex text-[0.875rem] font-medium text-foreground underline-offset-4 hover:underline"
        >
          Back to Privacy Policy
        </Link>
      </div>
    );
  }

  return (
    <form
      action="/api/data-rights"
      method="post"
      className="relative flex flex-col gap-4"
      onSubmit={() => setPending(true)}
    >
      <input type="hidden" name="page" value={page} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="rights-name" className="text-[12px] text-muted-foreground">
          Full name
        </Label>
        <Input
          id="rights-name"
          name="name"
          maxLength={120}
          required
          autoComplete="name"
          className={fieldClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="rights-email" className="text-[12px] text-muted-foreground">
          Email
        </Label>
        <Input
          id="rights-email"
          name="email"
          maxLength={254}
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="request_type" className="text-[12px] text-muted-foreground">
          Request type
        </Label>
        <select
          id="request_type"
          name="request_type"
          required
          defaultValue=""
          className={cn(fieldClass, "w-full")}
        >
          <option value="" disabled>
            Select a request type
          </option>
          {DATA_RIGHTS_TYPES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="details" className="text-[12px] text-muted-foreground">
          Details
        </Label>
        <Textarea
          id="details"
          name="details"
          required
          maxLength={2000}
          placeholder="Describe the request. Do not include passwords, payment card numbers, or government ID images."
          className={cn(fieldClass, "h-36 resize-none py-3")}
        />
      </div>

      {error ? (
        <p className="text-[0.875rem] text-rose-600" role="alert">
          {error === "email"
            ? "Please enter a valid email."
            : error === "missing"
              ? "Name, email, request type, and details are required."
              : error === "consent"
                ? "Please confirm that we may process this request."
                : error === "rate"
                  ? "Too many attempts from this network. Please wait and try again."
                  : error === "type"
                    ? "Choose a valid request type."
                    : error === "config"
                      ? `The form is unavailable. Please email ${SITE.email}.`
                      : "Something went wrong. Please try again or email us."}
        </p>
      ) : null}

      <ConsentCheckbox
        id="consent_request"
        name="consent_request"
        error={error === "consent"}
      >
        I agree to {SITE.name} processing the information in this form solely
        to receive, verify, and handle this request. <PrivacyNoticeLink />{" "}
        <NoticeVersionNote />.
      </ConsentCheckbox>

      <button
        type="submit"
        disabled={pending}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 w-full rounded-full px-6 disabled:opacity-70",
          "dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
        )}
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Submit request
            <ArrowUpRight className="size-3.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
