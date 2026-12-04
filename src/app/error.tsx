"use client";

import Link from "next/link";

export default function PageError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-wide grid min-h-[65vh] place-content-center gap-5 text-center">
      <h1 className="text-3xl font-semibold">This page couldn’t load.</h1>
      <p>You can try again or return to the homepage.</p>
      <div className="flex justify-center gap-5">
        <button className="underline" type="button" onClick={reset}>Try again</button>
        <Link className="underline" href="/">Go to homepage</Link>
      </div>
    </section>
  );
}
