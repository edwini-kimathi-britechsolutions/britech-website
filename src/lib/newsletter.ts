import "server-only";
import { randomBytes } from "node:crypto";
import type { ConsentKind } from "@prisma/client";
import { db } from "@/lib/db";
import { consents } from "@/lib/data";

/** Records what someone agreed to (or declined), with the wording version in force. */
export async function recordConsents(
  email: string,
  items: { kind: ConsentKind; granted: boolean }[],
  meta: { source: string; ip?: string | null; inquiryId?: string | null }
) {
  if (items.length === 0) return;
  await db.consent.createMany({
    data: items.map((c) => ({
      email,
      kind: c.kind,
      granted: c.granted,
      source: meta.source,
      inquiryId: meta.inquiryId ?? null,
      version: consents.version,
      ip: meta.ip ? meta.ip.slice(0, 64) : null,
    })),
  });
}

/**
 * Adds (or re-activates) a newsletter subscriber. Idempotent: an existing active subscriber is left as is,
 * so the response never reveals whether an address was already on the list.
 */
export async function subscribe(email: string, opts: { name?: string | null; source: string; ip?: string | null }) {
  const existing = await db.subscriber.findUnique({ where: { email } });
  if (existing) {
    if (existing.unsubscribedAt) {
      await db.subscriber.update({ where: { id: existing.id }, data: { unsubscribedAt: null, source: opts.source } });
    }
    return;
  }
  await db.subscriber.create({
    data: {
      email,
      name: opts.name || null,
      source: opts.source,
      token: randomBytes(24).toString("hex"),
      ip: opts.ip ? opts.ip.slice(0, 64) : null,
    },
  });
}

export const unsubscribeUrl = (siteUrl: string, token: string) => `${siteUrl}/newsletter/unsubscribe?token=${token}`;
