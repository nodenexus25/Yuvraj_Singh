"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { handleContact, type ContactState } from "@/lib/contact";
import { getLimiter } from "@/lib/rate-limit";
import { getContent } from "@/lib/content";
import type { ContactInput } from "@/lib/schemas";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

async function sendWithResend(input: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");
  const { site } = await getContent();
  const resend = new Resend(apiKey);
  const { error } = await withTimeout(
    resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: input.email,
      subject: `Portfolio message from ${input.name}`,
      text: `${input.message}\n\n— ${input.name} <${input.email}>`,
    }),
    8000,
  );
  if (error) throw new Error(error.message);
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const h = await headers();
  const clientKey = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "anonymous";
  return handleContact(formData, { limiter: getLimiter(), send: sendWithResend, clientKey });
}
