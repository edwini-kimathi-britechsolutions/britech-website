import type { Metadata } from "next";
import { PageHero, Container } from "@/components/ui";
import { privacyPolicy, type PolicyBlock } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Britech Solutions Ltd collects, uses, protects and retains personal data under Tanzania’s Personal Data Protection Act, 2022.",
};

const updated = new Date(`${privacyPolicy.updated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Turns bare URLs and email addresses in the policy text into links. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-900 underline underline-offset-2">
            {p}
          </a>
        ) : /@/.test(p) && /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(p) ? (
          <a key={i} href={`mailto:${p}`} className="font-medium text-navy-900 underline underline-offset-2">
            {p}
          </a>
        ) : (
          p
        )
      )}
    </>
  );
}

function Block({ b }: { b: PolicyBlock }) {
  if ("h" in b) return <h3 className="mt-6 font-semibold text-navy-900">{b.h}</h3>;
  if ("ul" in b)
    return (
      <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-navy-300">
        {b.ul.map((li) => (
          <li key={li}>
            <Linkify text={li} />
          </li>
        ))}
      </ul>
    );
  if ("address" in b)
    return (
      <address className="mt-3 rounded-xl border border-navy-100 bg-navy-50/60 p-5 not-italic">
        {b.address.map((line) => (
          <span key={line} className="block">
            <Linkify text={line} />
          </span>
        ))}
      </address>
    );
  return (
    <p className="mt-3">
      <Linkify text={b.p} />
    </p>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text={`Britech Solutions Ltd · Last updated ${updated}`} />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="Sections" className="hidden lg:col-span-4 lg:block">
            <ol className="sticky top-28 space-y-1.5 text-sm">
              {privacyPolicy.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#section-${i + 1}`} className="text-navy-500 hover:text-navy-900">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="leading-relaxed text-navy-600 lg:col-span-8">
            {privacyPolicy.sections.map((s, i) => (
              <section key={s.title} id={`section-${i + 1}`} className="scroll-mt-28 border-b border-navy-100 pb-8 pt-8 first:pt-0 last:border-0">
                <h2 className="text-xl font-bold text-navy-900">
                  {i + 1}. {s.title}
                </h2>
                {s.blocks.map((b, j) => (
                  <Block key={j} b={b as PolicyBlock} />
                ))}
              </section>
            ))}
            <div className="mt-10 rounded-2xl bg-navy-900 p-7 text-navy-200">
              {privacyPolicy.closing.map((line, i) => (
                <p key={line} className={i === 0 ? "font-semibold text-white" : "mt-1"}>
                  {line}
                </p>
              ))}
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
