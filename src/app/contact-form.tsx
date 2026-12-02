"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const field =
  "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-foreground placeholder:text-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl border border-gold/40 bg-gold/10 p-6">
        <p className="font-semibold">Message sent.</p>
        <p className="mt-1 text-muted">
          {state.message ?? "Thanks! We'll be in touch."}
        </p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};

  return (
    <form action={action} className="grid gap-4" noValidate>
      {/* Honeypot for bots */}
      <div aria-hidden="true" className="hidden">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <input name="name" defaultValue={v.name} required autoComplete="name" className={field} aria-invalid={!!err.name} />
          {err.name && <span className="text-sm text-red-500">{err.name}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" defaultValue={v.email} required autoComplete="email" className={field} aria-invalid={!!err.email} />
          {err.email && <span className="text-sm text-red-500">{err.email}</span>}
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        What’s this about?
        <select name="reason" defaultValue={v.reason ?? "general"} key={v.reason} className={field}>
          <option value="general">General question</option>
          <option value="speaking">I want to give a talk</option>
          <option value="hosting">I can host a meetup</option>
          <option value="sponsoring">I’d like to sponsor</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea name="message" rows={5} defaultValue={v.message} required className={field} aria-invalid={!!err.message} />
        {err.message && <span className="text-sm text-red-500">{err.message}</span>}
      </label>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-500">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="justify-self-start rounded-full bg-gold px-6 py-2.5 font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
