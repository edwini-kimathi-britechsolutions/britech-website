"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { unsubscribeNewsletter } from "../actions";

export default function UnsubscribeForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(unsubscribeNewsletter, undefined);
  if (state?.ok) {
    return (
      <p role="status" className="flex items-start gap-2 rounded-xl bg-navy-50 px-5 py-4 text-navy-800">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> You’ve been unsubscribed and won’t receive further newsletters from us.
      </p>
    );
  }
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {state.error}
        </p>
      )}
      <input type="hidden" name="token" value={token} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" />} Unsubscribe
      </button>
    </form>
  );
}
