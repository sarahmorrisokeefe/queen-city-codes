"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const topics = ["general", "updates", "speaking", "hosting", "sponsoring"] as const;
type Topic = (typeof topics)[number];
const isTopic = (t: string): t is Topic => (topics as readonly string[]).includes(t);

const messageHints: Record<Topic, string> = {
  general: "",
  updates: "Optional",
  speaking: "A working title and what people will learn. A rough idea is fine.",
  hosting: "Where is the space, and how many people fit?",
  sponsoring: "Your company and what you'd like to sponsor.",
};

const field =
  "w-full rounded-lg border border-ink-border bg-ink-raised px-3 py-2.5 text-paper placeholder:text-mist/70 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [topic, setTopic] = useState<Topic>("general");
  const formRef = useRef<HTMLFormElement>(null);

  // Links like #contact-speaking pick the topic and bring the form into view.
  useEffect(() => {
    const apply = () => {
      const match = window.location.hash.match(/^#contact-(\w+)$/);
      if (!match || !isTopic(match[1])) return;
      setTopic(match[1]);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
      formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl border border-ember/40 bg-ember/10 p-6 text-paper">
        <p className="font-semibold">Message sent.</p>
        <p className="mt-1 text-haze">
          {state.message ?? "Thanks! We'll be in touch."}
        </p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};

  return (
    <form ref={formRef} action={action} className="grid gap-4 text-paper" noValidate>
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
          {err.name && <span className="text-sm text-ember-light">{err.name}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" defaultValue={v.email} required autoComplete="email" className={field} aria-invalid={!!err.email} />
          {err.email && <span className="text-sm text-ember-light">{err.email}</span>}
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        What’s this about?
        <select name="reason" value={topic} onChange={(e) => isTopic(e.target.value) && setTopic(e.target.value)} className={field}>
          <option value="general">General question</option>
          <option value="updates">Tell me when the next meetup is set</option>
          <option value="speaking">I want to give a talk</option>
          <option value="hosting">I can host a meetup</option>
          <option value="sponsoring">I’d like to sponsor</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea name="message" rows={5} defaultValue={v.message} required={topic !== "updates"} placeholder={messageHints[topic]} className={field} aria-invalid={!!err.message} />
        {err.message && <span className="text-sm text-ember-light">{err.message}</span>}
      </label>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-ember-light">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="justify-self-start inline-flex min-h-12 items-center rounded-[10px] bg-ember px-[22px] font-semibold text-ink transition-colors hover:bg-ember-light disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
