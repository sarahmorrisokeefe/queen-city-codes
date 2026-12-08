"use client";

import { useActionState } from "react";
import { joinMailingList, type SignupState } from "./signup-actions";

const initial: SignupState = { status: "idle" };

export function SignupForm() {
  const [state, action, pending] = useActionState(joinMailingList, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-[10px] border border-ember/40 bg-ember/10 px-4 py-3 font-semibold text-white">
        You&rsquo;re on the list. We&rsquo;ll email you when the date and venue are set.
      </p>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-2" noValidate>
      <div aria-hidden="true" className="hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label htmlFor="signup-email" className="text-sm font-medium text-haze">
        Get an email when the date and venue are set
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="signup-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.email}
          aria-invalid={state.status === "error"}
          className="min-h-12 w-full min-w-0 flex-1 rounded-[10px] border border-ink-border bg-ink px-3 text-paper placeholder:text-mist/70 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[10px] bg-ember px-[22px] font-semibold text-ink transition-colors hover:bg-ember-light disabled:opacity-60"
        >
          {pending ? "Adding…" : "Notify me"}
        </button>
      </div>
      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-ember-light">{state.message}</p>
      )}
      <p className="text-xs text-mist">Just meetup announcements. Unsubscribe anytime.</p>
    </form>
  );
}
