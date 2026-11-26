import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { Container } from "@/components/ui";
import UnsubscribeForm from "./UnsubscribeForm";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false } };

/** Shows the address and asks for a click, so link scanners and previews can’t unsubscribe anyone. */
export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = (await searchParams).token ?? "";
  const sub = /^[a-f0-9]{48}$/.test(token) ? await db.subscriber.findUnique({ where: { token } }) : null;
  // Mask the address: j***@example.com
  const masked = sub ? sub.email.replace(/^(.)[^@]*(@.*)$/, "$1***$2") : "";

  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-xl">
        <h1 className="text-3xl font-bold tracking-tight text-navy-900">Newsletter preferences</h1>
        {!sub ? (
          <p className="mt-4 text-navy-600">
            This unsubscribe link isn’t valid. If you keep receiving emails you don’t want, contact us at{" "}
            <a href="mailto:info@britechsolutions.co.tz" className="font-medium text-navy-900 underline">
              info@britechsolutions.co.tz
            </a>
            .
          </p>
        ) : sub.unsubscribedAt ? (
          <p className="mt-4 text-navy-600">{masked} is already unsubscribed.</p>
        ) : (
          <>
            <p className="mt-4 text-navy-600">
              Unsubscribe <span className="font-semibold text-navy-900">{masked}</span> from Britech Solutions newsletters and updates?
            </p>
            <div className="mt-6">
              <UnsubscribeForm token={token} />
            </div>
          </>
        )}
        <p className="mt-10 text-sm text-navy-500">
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
        </p>
      </Container>
    </section>
  );
}
