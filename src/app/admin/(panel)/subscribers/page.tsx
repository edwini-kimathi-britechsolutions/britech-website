import { Download } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { EmptyState, FilterChips, Pagination, SearchForm, parsePage } from "@/components/listing";
import { PageTitle } from "@/components/admin/StatusBadge";

export const metadata = { title: "Newsletter subscribers" };

const PAGE_SIZE = 50;

export default async function SubscribersPage({ searchParams }: { searchParams: Promise<{ view?: string; q?: string; page?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const sp = await searchParams;
  const view = sp.view === "unsubscribed" ? "unsubscribed" : undefined;
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const page = parsePage(sp.page);

  const where: Prisma.SubscriberWhereInput = {
    unsubscribedAt: view ? { not: null } : null,
    ...(q ? { OR: [{ email: { contains: q } }, { name: { contains: q } }] } : {}),
  };
  const [rows, total, active, gone] = await Promise.all([
    db.subscriber.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    db.subscriber.count({ where }),
    db.subscriber.count({ where: { unsubscribedAt: null } }),
    db.subscriber.count({ where: { unsubscribedAt: { not: null } } }),
  ]);

  return (
    <div>
      <PageTitle
        title="Newsletter subscribers"
        text="People who signed up in the website footer or ticked marketing consent on the contact form."
        action={
          <a
            href="/admin/subscribers/export"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <Download className="h-4 w-4" /> Export active (CSV)
          </a>
        }
      />
      <p className="mb-6 rounded-lg bg-navy-50 px-4 py-3 text-sm text-navy-600">
        The CSV includes each person’s unsubscribe link. Put it in every newsletter you send, so people can opt out with one click.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterChips
          path="/admin/subscribers"
          param="view"
          value={view}
          keep={{ q }}
          options={[
            { label: "Active", count: active },
            { label: "Unsubscribed", value: "unsubscribed", count: gone },
          ]}
        />
        <SearchForm path="/admin/subscribers" q={q} keep={{ view }} placeholder="Search email or name" />
      </div>

      <div className="mt-6">
        {rows.length === 0 ? (
          <EmptyState title={q ? "No subscribers match your search" : "No subscribers yet"} resetHref={q ? "/admin/subscribers" : undefined} />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wider text-navy-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Source</th>
                  <th className="px-5 py-3 font-semibold">Subscribed</th>
                  {view && <th className="px-5 py-3 font-semibold">Unsubscribed</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-medium text-navy-900">{r.email}</td>
                    <td className="px-5 py-3 text-navy-600">{r.name ?? "Not provided"}</td>
                    <td className="px-5 py-3 capitalize text-navy-600">{r.source}</td>
                    <td className="px-5 py-3 text-navy-600">{formatDate(r.createdAt)}</td>
                    {view && <td className="px-5 py-3 text-navy-600">{r.unsubscribedAt ? formatDate(r.unsubscribedAt) : ""}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Pagination path="/admin/subscribers" params={{ view, q }} page={page} pages={Math.max(1, Math.ceil(total / PAGE_SIZE))} total={total} pageSize={PAGE_SIZE} noun="subscribers" />
    </div>
  );
}
