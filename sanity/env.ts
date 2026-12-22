// Sanity stays switched off until NEXT_PUBLIC_SANITY_PROJECT_ID is set.
// Use a NEW Sanity project for this site, never the Mangalayan project.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";

export function isSanityConfigured(): boolean {
  return /^[a-z0-9]+$/.test(projectId);
}
