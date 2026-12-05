"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Select } from "@base-ui/react/select";
import { budgetCurrency, PROJECT_BUDGETS } from "@/constants/project-budgets";
import { ArrowUpRight, Check, ChevronDown, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buttonVariants } from "@/components/ui/button";
import { recordEnquiryAttempt } from "@/components/privacy/analytics";
import { attemptField } from "@/constants/measurement";
import { SITE } from "@/constants/site";
import { DIAL_COUNTRIES, getDialCountry } from "@/data/dial-codes";
import {
  ConsentCheckbox,
  PrivacyNoticeLink,
} from "@/components/privacy/consent-checkbox";
import { cn } from "@/lib/utils";

const MESSAGE_MAX = 1000;

const fieldClass =
  "h-12 rounded-full border-black/20 bg-white/40 px-5 text-base shadow-none focus-visible:border-neutral-700 focus-visible:ring-0 focus-visible:ring-offset-0 dark:border-white/25 dark:bg-white/[0.06] dark:focus-visible:border-white/80";

const emailDomains = [
  "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com",
  "live.com", "proton.me", "protonmail.com", "zoho.com", "aol.com", "rediffmail.com",
];

function ProjectBudgetField({ currency }: { currency: keyof typeof PROJECT_BUDGETS }) {
  return (
    <Select.Root name="budget" required modal={false}>
      <Select.Trigger
        aria-label={`Select a budget in ${currency}`}
        className={cn(fieldClass, "flex w-full items-center justify-between gap-3 border text-left text-foreground outline-none data-placeholder:text-muted-foreground md:text-sm")}
      >
        <Select.Value placeholder="Select a budget" />
        <span aria-hidden className="flex items-center gap-2 text-muted-foreground">
          <span className="text-xs">{currency}</span>
          <Select.Icon><ChevronDown className="size-4" /></Select.Icon>
        </span>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={6} className="z-50 w-[var(--anchor-width)]">
          <Select.Popup className="overflow-hidden rounded-2xl border border-black/10 bg-background p-1.5 text-foreground shadow-md dark:border-white/15">
            <Select.List data-lenis-prevent className="max-h-[min(18rem,var(--available-height))] overflow-y-auto overscroll-contain">
              {PROJECT_BUDGETS[currency].map(budget => (
                <Select.Item key={budget} value={budget} className="flex min-h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 text-sm outline-none data-highlighted:bg-foreground/10">
                  <Select.ItemText>{budget}</Select.ItemText>
                  <Select.ItemIndicator><Check aria-hidden className="size-4" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

function WorkEmailField() {
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);
  const match = email.match(/^([^@\s]+)@([^@\s]*)$/);
  const domainPrefix = match?.[2].toLowerCase();
  const suggestions = match && domainPrefix !== undefined
    ? emailDomains
        .filter((domain) => domain.startsWith(domainPrefix) && domain !== domainPrefix)
        .map((domain) => `${match[1]}@${domain}`)
    : [];

  return (
    <Autocomplete.Root
      name="email"
      required
      value={email}
      onValueChange={setEmail}
      items={suggestions}
      filter={null}
      open={open && suggestions.length > 0}
      onOpenChange={setOpen}
      openOnInputClick
    >
      <Autocomplete.Input
        id="email"
        maxLength={254}
        type="email"
        autoComplete="email"
        aria-label="Work email"
        placeholder="Work email"
        className={cn(fieldClass, "w-full min-w-0 border outline-none placeholder:text-muted-foreground md:text-sm")}
        onKeyDown={(event) => {
          if (event.key === "Home" || event.key === "End") event.preventBaseUIHandler();
        }}
      />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4} className="z-50 w-[var(--anchor-width)]">
          <Autocomplete.Popup className="overflow-hidden rounded-2xl border border-black/10 bg-background p-1 shadow-md dark:border-white/15">
            <Autocomplete.List
              aria-label="Suggested email addresses"
              data-lenis-prevent
              className="max-h-[min(12rem,var(--available-height))] overflow-y-auto overscroll-contain"
            >
              {(address: string) => (
                <Autocomplete.Item
                  key={address}
                  value={address}
                  className="cursor-pointer truncate rounded-xl px-4 py-2 text-sm text-foreground data-highlighted:bg-foreground/10"
                >
                  {address}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}

/**
 * Native HTML form POST to /api/contact — no client AJAX to Google.
 * Hidden Source + UTM fields are filled from the current URL.
 */
export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const attemptRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [countryIso, setCountryIso] = useState("IN");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [message, setMessage] = useState("");
  const [utm, setUtm] = useState({
    source: "Contact Page",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    page: "",
    referrer: "",
  });

  const country = getDialCountry(countryIso);
  const currency = budgetCurrency(country.dial);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setError(params.get("error"));
    const topic = params.get("topic")?.trim();
    if (topic) setMessage(current => current || (`I’d like to talk about ${topic}`).slice(0, MESSAGE_MAX));
    setUtm({
      source: params.get("source") || "Contact Page",
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      utm_term: params.get("utm_term") || "",
      utm_content: params.get("utm_content") || "",
      page: window.location.href.split("?")[0] || "",
      referrer: document.referrer || "",
    });
  }, []);

  useEffect(() => {
    const restore = () => setPending(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  const onPhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, country.max);
    setPhoneDigits(digits);
    if (!digits) {
      setPhoneError("");
      return;
    }
    if (digits.length < country.min) {
      setPhoneError(
        `Enter ${country.min}${country.min === country.max ? "" : `–${country.max}`} digits`
      );
    } else {
      setPhoneError("");
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (phoneDigits.length < country.min) {
      event.preventDefault();
      setPhoneError(
        `Enter ${country.min}${country.min === country.max ? "" : `–${country.max}`} digits`
      );
      phoneRef.current?.focus();
      return;
    }
    if (message.length > MESSAGE_MAX) {
      event.preventDefault();
      return;
    }
    if (pending) { event.preventDefault(); return; }
    recordEnquiryAttempt(attemptRef.current);
    setPending(true);
  };

  const fullPhone = phoneDigits ? `${country.dial}${phoneDigits}` : "";

  return (
    <form
      action="/api/contact"
      method="post"
      aria-label="Project enquiry"
      className="relative flex flex-col gap-4"
      onSubmit={onSubmit}
      noValidate={false}
    >
      <input type="hidden" name={attemptField} ref={attemptRef} />
      <input type="hidden" name="source" value={utm.source} />
      <input type="hidden" name="utm_source" value={utm.utm_source} />
      <input type="hidden" name="utm_medium" value={utm.utm_medium} />
      <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />
      <input type="hidden" name="utm_term" value={utm.utm_term} />
      <input type="hidden" name="utm_content" value={utm.utm_content} />
      <input type="hidden" name="page" value={utm.page} />
      <input type="hidden" name="referrer" value={utm.referrer} />
      <input type="hidden" name="country_code" value={country.dial} />
      <input type="hidden" name="phone" value={fullPhone} />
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

      <Input
        id="name"
        name="name"
        maxLength={120}
        aria-label="Full name"
        autoComplete="name"
        placeholder="Full name"
        required
        className={fieldClass}
      />
      <WorkEmailField />

      <div className="grid items-start gap-4 sm:grid-cols-2">
        <Input
          id="company"
          name="company"
          maxLength={120}
          required
          aria-label="Company name"
          autoComplete="organization"
          placeholder="Company name"
          className={fieldClass}
        />
        <div className="min-w-0">
          <div
            className={cn(
              "flex h-12 items-center rounded-full border border-black/20 bg-white/40 text-foreground transition-colors focus-within:border-neutral-700 dark:border-white/25 dark:bg-white/[0.06] dark:focus-within:border-white/80",
              phoneError && "border-rose-600 focus-within:border-rose-600 dark:border-rose-400 dark:focus-within:border-rose-400"
            )}
          >
            <div className="relative flex h-full shrink-0 items-center gap-1 pl-4 pr-2">
              <span aria-hidden="true" className="text-sm font-medium">{country.dial}</span>
              <ChevronDown aria-hidden="true" className="size-3.5 text-muted-foreground" />
              <select
                aria-label="Country calling code"
                value={countryIso}
                onChange={(event) => {
                  const nextCountry = getDialCountry(event.target.value);
                  setCountryIso(nextCountry.iso);
                  setPhoneDigits((digits) => digits.slice(0, nextCountry.max));
                  setPhoneError("");
                }}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              >
                {DIAL_COUNTRIES.map((item) => (
                  <option key={item.iso} value={item.iso}>
                    {item.name} ({item.dial})
                  </option>
                ))}
              </select>
            </div>
            <span aria-hidden="true" className="h-5 w-px shrink-0 bg-black/10 dark:bg-white/20" />
            <input
              ref={phoneRef}
              id="phone_national"
              type="tel"
              required
              aria-label="Phone number"
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "phone-error" : undefined}
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="Phone number"
              value={phoneDigits}
              onChange={(event) => onPhoneChange(event.target.value)}
              maxLength={country.max}
              className="h-full min-w-0 flex-1 rounded-r-full border-0 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 md:text-sm"
            />
          </div>
          {phoneError && (
            <p id="phone-error" className="mt-1.5 px-3 text-xs text-rose-700" role="alert">
              {phoneError}
            </p>
          )}
        </div>
      </div>

      <ProjectBudgetField key={currency} currency={currency} />

      <div>
        <Textarea
          id="message"
          name="message"
          aria-label="What are you building?"
          aria-describedby="message-count"
          required
          value={message}
          onChange={(event) => setMessage(event.target.value.slice(0, MESSAGE_MAX))}
          maxLength={MESSAGE_MAX}
          placeholder="What can we help you with?"
          className={cn(fieldClass, "h-36 min-h-32 resize-y rounded-3xl py-4 [field-sizing:fixed]")}
          data-lenis-prevent
        />
        <p
          id="message-count"
          className={cn(
            "mt-1 text-right text-[0.75rem] tabular-nums text-muted-foreground",
            message.length >= MESSAGE_MAX && "text-rose-600"
          )}
        >
          {message.length}/{MESSAGE_MAX}
        </p>
      </div>

      {error ? (
        <p className="text-[0.875rem] text-rose-600" role="alert">
          {error === "email"
            ? "Please enter a valid email."
            : error === "missing"
              ? "Enter your name, work email, company name, and project message."
              : error === "budget"
                ? "Select a budget from the list."
                : error === "phone"
                  ? "Enter a valid phone number for the selected country."
                  : error === "message"
                    ? "Message must be 1000 characters or fewer."
                    : error === "consent"
                      ? "Please confirm that we may process this enquiry in order to respond."
                      : error === "rate"
                        ? "Too many attempts from this network. Please wait a few minutes and try again."
                        : error === "config"
                          ? "Form isn’t configured yet. Email us directly for now."
                          : "Something went wrong. Please try again or email us."}
        </p>
      ) : null}

      <div className="space-y-3">
        <ConsentCheckbox
          id="consent_enquiry"
          name="consent_enquiry"
          error={error === "consent"}
        >
          {SITE.name} may reply to me. <PrivacyNoticeLink className="whitespace-nowrap underline" />
        </ConsentCheckbox>

        <button
          type="submit"
          disabled={pending}
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 w-full rounded-full px-6 disabled:opacity-70",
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
              Send message
              <ArrowUpRight className="size-3.5" aria-hidden />
            </>
          )}
        </button>

      </div>
    </form>
  );
}
