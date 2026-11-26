import type { Metadata } from "next";
import CTA from "@/components/CTA";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Icon from "@/components/Icon";
import { Container, PageHero } from "@/components/ui";
import { practices, servicesIn } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Digital transformation, consulting and advisory, and engineering services from Britech Solutions Ltd in Arusha, Tanzania.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Integrated Expertise. Innovative Solutions. Sustainable Impact."
        text="We combine digital transformation, engineering, and strategic advisory expertise to help organisations solve complex challenges, improve performance, and build a more resilient future."
      />
      {practices.map((pr, i) => {
        const list = servicesIn(pr.slug);
        return (
          <section key={pr.slug} id={pr.slug} className={`scroll-mt-24 py-16 sm:py-20 ${i % 2 ? "bg-navy-50/50" : ""}`}>
            <Container>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white">
                      <Icon name={pr.icon} className="h-7 w-7" />
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight text-navy-200">{pr.number}</span>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold tracking-tight text-navy-900">{pr.title}</h2>
                  <p className="mt-2 text-lg font-medium text-navy-700">{pr.tagline}</p>
                  <div className="mt-5 space-y-4 leading-relaxed text-navy-500">
                    {pr.intro.map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {pr.capabilities.map((c) => (
                      <li key={c} className="flex gap-3 rounded-xl border border-navy-100 bg-white p-4 text-sm font-medium text-navy-800">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" /> {c}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 leading-relaxed text-navy-600">{pr.closing}</p>
                </div>
              </div>

              {list.length === 1 ? (
                <Link
                  href={`/solutions/${list[0].slug}`}
                  className="mt-10 inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline"
                >
                  More about {pr.title} <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <h3 className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-navy-500">{pr.title} services</h3>
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    {list.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/solutions/${s.slug}`}
                        className="group flex gap-6 rounded-2xl border border-navy-100 bg-white p-7 transition hover:-translate-y-1 hover:border-navy-300 hover:shadow-xl hover:shadow-navy-900/5"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                          <Icon name={s.icon} className="h-6 w-6" />
                        </span>
                        <div>
                          <h4 className="text-xl font-semibold text-navy-900">{s.title}</h4>
                          <p className="mt-2 leading-relaxed text-navy-500">{s.short}</p>
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-900">
                            Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </Container>
          </section>
        );
      })}
      <CTA />
    </>
  );
}
