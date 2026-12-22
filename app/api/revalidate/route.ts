import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_CACHE_TAG } from "@/sanity/lib/fetch";

/**
 * Sanity publish webhook. Point a GROQ-powered webhook at /api/revalidate with the
 * secret in SANITY_REVALIDATE_SECRET; the signature is checked before anything is cleared.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: "Revalidation is not configured." }, { status: 501 });
  }
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret, true);
    if (!isValidSignature) {
      return Response.json({ message: "Invalid signature." }, { status: 401 });
    }
    // Webhooks are outside a Server Action, so expire immediately: the next visit gets fresh content.
    revalidateTag(SANITY_CACHE_TAG, { expire: 0 });
    return Response.json({ revalidated: true, type: body?._type ?? null });
  } catch {
    return Response.json({ message: "Could not read the webhook body." }, { status: 400 });
  }
}
