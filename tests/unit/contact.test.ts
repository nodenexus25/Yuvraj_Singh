import { describe, expect, it, vi } from "vitest";
import { handleContact } from "@/lib/contact";
import { createMemoryLimiter, type Limiter } from "@/lib/rate-limit";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
}

const valid = { name: "Asha Verma", email: "asha@company.in", message: "Hi! I'd like to talk about a new website." };
const allow: Limiter = { limit: async () => ({ success: true }) };

describe("handleContact", () => {
  it("sends a valid message", async () => {
    const send = vi.fn().mockResolvedValue(undefined);
    const result = await handleContact(form(valid), { limiter: allow, send, clientKey: "1.1.1.1" });
    expect(result.status).toBe("success");
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ name: "Asha Verma", email: "asha@company.in" }));
  });

  it("pretends to succeed and drops the message when the honeypot is filled", async () => {
    const send = vi.fn();
    const result = await handleContact(form({ ...valid, company: "Spam Inc" }), { limiter: allow, send, clientKey: "k" });
    expect(result.status).toBe("success");
    expect(send).not.toHaveBeenCalled();
  });

  it("returns field errors and keeps the values for invalid input", async () => {
    const send = vi.fn();
    const result = await handleContact(form({ name: "A", email: "not-an-email", message: "short" }), {
      limiter: allow,
      send,
      clientKey: "k",
    });
    expect(result.status).toBe("error");
    expect(result.fieldErrors?.name).toBeTruthy();
    expect(result.fieldErrors?.email).toBeTruthy();
    expect(result.fieldErrors?.message).toBeTruthy();
    expect(result.values?.email).toBe("not-an-email");
    expect(send).not.toHaveBeenCalled();
  });

  it("blocks after the rate limit", async () => {
    const limiter = createMemoryLimiter(2, 60_000);
    const send = vi.fn().mockResolvedValue(undefined);
    const deps = { limiter, send, clientKey: "same-ip" };
    expect((await handleContact(form(valid), deps)).status).toBe("success");
    expect((await handleContact(form(valid), deps)).status).toBe("success");
    const third = await handleContact(form(valid), deps);
    expect(third.status).toBe("error");
    expect(third.message).toMatch(/try again/i);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("reports a send failure without throwing", async () => {
    const send = vi.fn().mockRejectedValue(new Error("Resend down"));
    const result = await handleContact(form(valid), { limiter: allow, send, clientKey: "k" });
    expect(result.status).toBe("error");
    expect(result.values?.message).toBe(valid.message);
  });
});

describe("createMemoryLimiter", () => {
  it("frees up again after the window", async () => {
    let now = 0;
    const limiter = createMemoryLimiter(1, 1000, () => now);
    expect((await limiter.limit("a")).success).toBe(true);
    expect((await limiter.limit("a")).success).toBe(false);
    expect((await limiter.limit("b")).success).toBe(true);
    now = 1500;
    expect((await limiter.limit("a")).success).toBe(true);
  });
});
