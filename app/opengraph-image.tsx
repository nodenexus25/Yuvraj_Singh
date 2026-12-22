import { getContent } from "@/lib/content";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Yuvraj Singh Rawal, full-stack software developer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { site } = await getContent();
  return renderOgImage({ label: site.location, title: site.name, subtitle: site.tagline });
}
