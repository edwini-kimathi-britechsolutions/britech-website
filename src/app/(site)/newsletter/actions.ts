"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp } from "@/lib/auth";
import { recordConsents, subscribe } from "@/lib/newsletter";

export type NewsletterState = { error?: string; ok?: boolean } | undefined;

const Signup = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(191),
  name: z.string().trim().max(120).optional(),
});

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 5;
const MIN_FILL_MS = 2000;

export async function subscribeNewsletter(_: NewsletterState, fd: FormData): Promise<NewsletterState> {
  // Spam traps: a hidden field humans never fill, and a minimum time on the page.
  if (String(fd.get("website") ?? "") !== "") return { ok: true };
  const startedAt = Number(fd.get("t"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) return { error: "Please try again in a moment." };

  if (fd.get("consent_marketing") !== "on") return { error: "Please tick the box to agree to receive our updates." };

  const parsed = Signup.safeParse({ email: fd.get("email"), name: fd.get("name") || undefined });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const ip = await clientIp();
  const key = `nl:${ip}`;
  const recent = await db.loginAttempt.count({ where: { key, createdAt: { gt: new Date(Date.now() - WINDOW_MS) } } });
  if (recent >= MAX_PER_HOUR) return { error: "Too many sign-ups from your connection. Please try again later." };
  await db.loginAttempt.create({ data: { key } });

  const { email, name } = parsed.data;
  await subscribe(email, { name, source: "newsletter", ip });
  await recordConsents(email, [{ kind: "MARKETING", granted: true }], { source: "newsletter", ip });
  return { ok: true };
}

export type UnsubscribeState = { error?: string; ok?: boolean } | undefined;

export async function unsubscribeNewsletter(_: UnsubscribeState, fd: FormData): Promise<UnsubscribeState> {
  const token = String(fd.get("token") ?? "");
  if (!/^[a-f0-9]{48}$/.test(token)) return { error: "This unsubscribe link isn’t valid." };
  const sub = await db.subscriber.findUnique({ where: { token } });
  if (!sub) return { error: "This unsubscribe link isn’t valid." };
  if (!sub.unsubscribedAt) {
    await db.subscriber.update({ where: { id: sub.id }, data: { unsubscribedAt: new Date() } });
    await recordConsents(sub.email, [{ kind: "MARKETING", granted: false }], { source: "unsubscribe", ip: await clientIp() });
  }
  return { ok: true };
}
