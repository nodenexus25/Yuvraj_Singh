import { z } from "zod";
import { contactInputSchema, type ContactInput } from "./schemas";
import type { Limiter } from "./rate-limit";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so the form keeps what the visitor typed after an error. */
  values?: { name: string; email: string; message: string };
};

export const initialContactState: ContactState = { status: "idle", message: "" };

export type ContactDeps = {
  limiter: Limiter;
  send: (input: ContactInput) => Promise<void>;
  clientKey: string;
};

function read(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}

/** Validates, rate-limits and sends a contact message. All I/O is injected, so it is unit-testable. */
export async function handleContact(formData: FormData, deps: ContactDeps): Promise<ContactState> {
  const values = { name: read(formData, "name"), email: read(formData, "email"), message: read(formData, "message") };
  const honeypot = read(formData, "company");

  // Bots fill the hidden field. Pretend it worked and drop the message.
  if (honeypot.trim() !== "") {
    return { status: "success", message: "Thanks! Your message is on its way." };
  }

  const parsed = contactInputSchema.safeParse({ ...values, company: "" });
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: { name: flat.name?.[0], email: flat.email?.[0], message: flat.message?.[0] },
      values,
    };
  }

  const { success } = await deps.limiter.limit(deps.clientKey).catch(() => ({ success: true }));
  if (!success) {
    return {
      status: "error",
      message: "You've sent a few messages in a short time. Please try again in about ten minutes, or email me directly.",
      values,
    };
  }

  try {
    await deps.send(parsed.data);
    return { status: "success", message: "Thanks! Your message is on its way. I'll reply by email." };
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again, or email me directly.",
      values,
    };
  }
}
