import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTA from "@/components/CTA";
import { EmptyState, FilterChips, Pagination, SearchForm, parsePage } from "@/components/listing";
import { PostCard, ProjectCard } from "@/components/site-cards";
import { Container, PageHero } from "@/components/ui";
import { PROJECT_PAGE_SIZE, getLatestPosts, getProjectSectors, getProjectsPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects & Insights",
  description: "Project experience, case studies and insights from Britech Solutions across technology, engineering and advisory.",
};

type SP = { q?: string; sector?: string; page?: string };

export default async function ProjectsInsightsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const page = parsePage(sp.page);
  const sectors = await getProjectSectors();
  const sector = sectors.some((s) => s.name === sp.sector) ? sp.sector : undefined;
  const [{ projects, total, pages }, posts] = await Promise.all([getProjectsPage({ q, sector, page }), getLatestPosts(3)]);
  // Search and filters only help once there are enough projects to browse.
  const showTools = Boolean(q || sector) || total > PROJECT_PAGE_SIZE;

  return (
    <>
      <PageHero
        eyebrow="Projects & Insights"
        title="Project experience and insights"
        text="Systems and solutions Britech has designed and delivered for organisations across Tanzania, with insights from our teams."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {showTools && (
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {sectors.length > 1 ? (
              <FilterChips
                path="/projects-insights"
                param="sector"
                value={sector}
                keep={{ q }}
                options={[{ label: "All", count: undefined }, ...sectors.map((s) => ({ label: s.name, value: s.name, count: s.count }))]}
              />
            ) : (
              <span />
            )}
            <SearchForm path="/projects-insights" q={q} keep={{ sector }} placeholder="Search projects" />
          </div>
          )}

          {projects.length === 0 ? (
            q || sector ? (
              <EmptyState title="No projects match your search" resetHref="/projects-insights" />
            ) : (
              <EmptyState title="Client projects coming soon" />
            )
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
          <Pagination path="/projects-insights" params={{ q, sector }} page={page} pages={pages} total={total} pageSize={PROJECT_PAGE_SIZE} noun="projects" />

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <p className="text-navy-700">
                <span className="font-semibold text-navy-900">Our own products.</span> The platforms Britech builds, runs and supports itself.
              </p>
              <Link href="/products" className="inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline">
                View products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <p className="text-navy-700">
                <span className="font-semibold text-navy-900">Clients & partners.</span> See the organizations we work with across Tanzania.
              </p>
              <Link href="/clients" className="inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline">
                View clients & partners <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {posts.length > 0 && (
        <section className="border-t border-navy-100 bg-navy-50/50 py-16 sm:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">Insights</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">Latest insights</h2>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline">
                All articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </>
  );
}
