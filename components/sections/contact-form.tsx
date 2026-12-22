"use client";

import { useActionState, useId } from "react";
import { Send } from "lucide-react";
import { sendContactMessage } from "@/app/actions/contact";
import { initialContactState } from "@/lib/contact";

function Field({
  label,
  name,
  type = "text",
  error,
  defaultValue,
  multiline = false,
  autoComplete,
}: {
  label: string;
  name: "name" | "email" | "message";
  type?: string;
  error?: string;
  defaultValue?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    required: true,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className:
      "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-[15px] text-text placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent aria-[invalid=true]:border-accent",
  };
  return (
    <div className="text-left">
      <label htmlFor={id} className="label mb-2 block text-muted">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} maxLength={5000} className={`${shared.className} min-h-32 resize-y`} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} maxLength={name === "email" ? 200 : 100} className={`${shared.className} min-h-11`} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-[13px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialContactState);

  if (state.status === "success") {
    return (
      <div role="status" className="card mx-auto max-w-[560px] p-6 text-center">
        <p className="text-[17px] text-text">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="mx-auto grid max-w-[560px] gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" error={state.fieldErrors?.name} defaultValue={state.values?.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={state.fieldErrors?.email} defaultValue={state.values?.email} />
      </div>
      <Field label="Message" name="message" multiline error={state.fieldErrors?.message} defaultValue={state.values?.message} />
      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div aria-live="polite" className="min-h-6 text-center text-[14px]">
        {state.status === "error" && <p className="text-accent">{state.message}</p>}
        {pending && <p className="text-muted">Sending…</p>}
      </div>
      <div className="flex justify-center">
        <button type="submit" className="btn" disabled={pending} aria-disabled={pending}>
          <Send size={15} aria-hidden="true" />
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
