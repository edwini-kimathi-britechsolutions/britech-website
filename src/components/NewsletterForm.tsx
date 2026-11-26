"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { subscribeNewsletter } from "@/app/(site)/newsletter/actions";
import { consents } from "@/lib/data";

/** Newsletter sign-up for dark backgrounds (footer). */
export default function NewsletterForm() {
  const [state, dispatch, pending] = useActionState(subscribeNewsletter, undefined);
  // When the form appeared, for the minimum-time spam check (set on mount so cached pages still work).
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  if (state?.ok) {
    return (
      <p role="status" className="flex items-start gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> Thank you for subscribing. You can unsubscribe at any time from the link in
        our emails.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("t", String(shownAt.current));
        startTransition(() => dispatch(fd));
      }}
      className="space-y-3"
    >
      {state?.error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {state.error}
        </p>
      )}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={191}
          autoComplete="email"
          placeholder="you@company.com"
          className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-navy-300 outline-none transition focus:border-white/40 focus:ring-4 focus:ring-white/10"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" />} Subscribe
        </button>
      </div>
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-navy-300">
        <input type="checkbox" name="consent_marketing" required className="mt-0.5 h-4 w-4 shrink-0 accent-brand-500" />
        <span>
          {consents.marketing.text}{" "}
          <Link href="/privacy" className="font-medium text-white underline underline-offset-2">
            Privacy Policy
          </Link>
        </span>
      </label>
    </form>
  );
}
