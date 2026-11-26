import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Target } from "lucide-react";
import CTA from "@/components/CTA";
import Icon from "@/components/Icon";
import { CountUp } from "@/components/motion";
import { Container, PageHero, PartnerMarquee, SectionHeading } from "@/components/ui";
import { about, company, engagementProcess, highlights, positioning, practices, servicesIn, stats, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Britech",
  description:
    "Britech Solutions Ltd is a multidisciplinary technology, engineering, and consulting firm headquartered in Arusha, Tanzania.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Britech" title={company.motto} text={`Britech Solutions Ltd is ${company.summary.replace(/^A /, "a ")}`} />

      {/* Who we are */}
      <section className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading center={false} eyebrow="Who we are" title="Integrated expertise for complex challenges" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-500">
              {about.whoWeAre.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 lg:sticky lg:top-28">
            {stats.map((st) => (
              <div key={st.label} className="bg-white p-8">
                <CountUp value={st.value} className="block text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl" />
                <p className="mt-2 text-navy-500">{st.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Vision, mission, purpose */}
      <section className="pb-20 sm:pb-24">
        <Container className="grid gap-6 lg:grid-cols-3">
          {[
            { I: Eye, title: "Our vision", body: [about.vision] },
            { I: Target, title: "Our mission", body: [about.mission] },
            { I: Compass, title: "Our purpose", lead: about.purposeTitle, body: about.purpose },
          ].map(({ I, title, lead, body }) => (
            <div key={title} className="rounded-3xl border border-navy-100 bg-white p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                <I className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-navy-900">{title}</h2>
              {lead && <p className="mt-3 font-semibold text-navy-800">{lead}</p>}
              {body.map((p) => (
                <p key={p.slice(0, 32)} className="mt-3 leading-relaxed text-navy-600">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </Container>
      </section>

      {/* Practices */}
      <section className="border-y border-navy-100 bg-navy-50/50 py-20 sm:py-24">
        <Container>
          <SectionHeading center={false} eyebrow="What we do" title="Three practices, one integrated team" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy-500">{positioning[1]}</p>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {practices.map((pr) => {
              const list = servicesIn(pr.slug);
              return (
                <Link
                  key={pr.slug}
                  href={list.length === 1 ? `/solutions/${list[0].slug}` : `/solutions#${pr.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 transition hover:border-navy-300 hover:shadow-lg hover:shadow-navy-900/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon name={pr.icon} className="h-6 w-6" />
                    </span>
                    <span className="text-3xl font-extrabold tracking-tight text-navy-100">{pr.number}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy-900">{pr.title}</h3>
                  <p className="mt-1 font-medium text-navy-700">{pr.tagline}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-navy-500">{pr.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-900">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading center={false} eyebrow="Our approach" title={about.approachTitle} text={about.approachIntro} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2 lg:grid-cols-5">
            {engagementProcess.map((step, i) => (
              <li key={step.title} className="bg-white p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why partner */}
      <section className="border-y border-navy-100 bg-navy-50/50 py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Why Britech" title="Why partner with Britech?" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-navy-100 bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Icon name={h.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-500">{h.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our core values" title="What we stand for" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-navy-100 pt-5">
                <h3 className="text-lg font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Commitment + team */}
      <section className="pb-8">
        <Container className="space-y-6">
          <div className="rounded-3xl border border-navy-100 bg-navy-50/60 p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">Our commitment</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{about.commitmentTitle}</h2>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-navy-600">{about.commitment}</p>
          </div>
          <div className="rounded-3xl bg-navy-900 p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Our team</p>
            <p className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">“Run it like you own it.”</p>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-navy-200">
              The key to our success lies in our passionate, professional, and highly skilled team, which brings together years of
              experience across transformative projects. Our team blends youthful energy and innovation with the depth and wisdom of
              seasoned experts, united by a shared vision, creativity, and purpose.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <p className="mb-6 text-center text-sm font-medium text-navy-400">Technology partners we work with</p>
        </Container>
        <PartnerMarquee />
      </section>

      <CTA />
    </>
  );
}
