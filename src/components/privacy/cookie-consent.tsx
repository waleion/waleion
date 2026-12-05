"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { analyticsConfigured, measureClick, measureServiceToggle, updateAnalytics } from "./analytics";
import { consentCookie as COOKIE_NAME } from "@/constants/measurement";
import { Cookie } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type CookieChoice = "accepted" | "rejected";


const PreferencesContext = createContext<(() => void) | undefined>(undefined);

function readCookieChoice(): CookieChoice | null {
  const value = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);

  return value === "accepted" || value === "rejected" ? value : null;
}

function saveCookieChoice(choice: CookieChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=${choice}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function CookiePreferencesButton() {
  const openPreferences = useContext(PreferencesContext);
  return <button type="button" onClick={openPreferences}>Cookie preferences</button>;
}

export function CookieConsent({ children, publicPaths }: { children: ReactNode; publicPaths: string[] }) {
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [isOpen, setOpen] = useState(false);
  const pathname = usePathname();
  const openPreferences = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const saved = readCookieChoice();
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const isReload = navigation ? navigation.type === "reload" : performance.navigation?.type === 1;
    setChoice(saved);
    if (saved === null && !isReload) setOpen(true);
    function refreshConsent() {
      if (document.visibilityState === "visible") setChoice(readCookieChoice());
    }
    document.addEventListener("visibilitychange", refreshConsent);
    window.addEventListener("pageshow", refreshConsent);
    return () => {
      document.removeEventListener("visibilitychange", refreshConsent);
      window.removeEventListener("pageshow", refreshConsent);
    };
  }, []);

  useEffect(() => {
    updateAnalytics(choice === "accepted", pathname, publicPaths);
  }, [choice, pathname, publicPaths]);

  useEffect(() => {
    if (!analyticsConfigured || choice !== "accepted") return;
    document.addEventListener("click", measureClick, true);
    document.addEventListener("toggle", measureServiceToggle, true);
    return () => {
      document.removeEventListener("click", measureClick, true);
      document.removeEventListener("toggle", measureServiceToggle, true);
    };
  }, [choice]);

  function choose(nextChoice: CookieChoice) {
    saveCookieChoice(nextChoice);
    setChoice(nextChoice);
    setOpen(false);
  }

  return (
    <PreferencesContext.Provider value={openPreferences}>
      {children}
      {isOpen && <ConsentDialog onChoose={choose} />}
    </PreferencesContext.Provider>
  );
}

function ConsentDialog({ onChoose }: { onChoose: (choice: CookieChoice) => void }) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const firstButton = dialog?.querySelector<HTMLButtonElement>("button");
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstButton?.focus({ preventScroll: true });

    function keepFocusInside(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, a[href]')
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", keepFocusInside);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <div className="cookie-preferences-dialog fixed inset-0 z-[150] bg-transparent">
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-description"
        className="fixed bottom-4 right-4 max-h-[calc(100dvh-2rem)] w-[min(92vw,32rem)] overflow-auto rounded-2xl border border-black/[0.06] bg-white text-neutral-950 shadow-[0_20px_70px_rgba(0,0,0,0.2)]"
      >
        <div className="px-5 pb-5 pt-5 sm:px-7 sm:pt-6">
          <h2
            id="cookie-consent-title"
            className="flex items-center gap-2.5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            <Cookie className="size-6 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>We value your privacy</span>
          </h2>
          <p
            id="cookie-consent-description"
            className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-[1rem]"
          >
            We use essential storage to keep this site working.{" "}
            {analyticsConfigured
              ? "With your permission, Google Analytics helps us understand which pages people visit and how they enquire."
              : "Optional analytics is currently turned off."}{" "}
            You can change your choice anytime from Cookie preferences in the footer.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 border-y border-neutral-200 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={() => onChoose("accepted")}
            className="min-h-12 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => onChoose("rejected")}
            className="min-h-12 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
          >
            Reject all
          </button>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm sm:px-7">
          <Link className="underline-offset-4 hover:underline" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="underline-offset-4 hover:underline" href="/terms">
            Terms of Service
          </Link>
        </div>
      </section>
    </div>
  );
}
