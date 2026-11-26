import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { unsubscribeUrl } from "@/lib/newsletter";
import { SITE_URL } from "@/lib/site";

/** CSV of active subscribers, with each person's unsubscribe link (for the newsletter tool). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "EDITOR")) {
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  }
  const rows = await db.subscriber.findMany({ where: { unsubscribedAt: null }, orderBy: { createdAt: "asc" } });

  // Quote every cell; prefix cells that start with =,+,-,@ so spreadsheets don't run them as formulas.
  const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const lines = [
    ["email", "name", "source", "subscribed_at", "unsubscribe_url"].map(cell).join(","),
    ...rows.map((r) =>
      [r.email, r.name ?? "", r.source, r.createdAt.toISOString(), unsubscribeUrl(SITE_URL, r.token)].map(cell).join(",")
    ),
  ];
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse("﻿" + lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="britech-subscribers-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
