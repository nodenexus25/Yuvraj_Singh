import { getProject, getProjects } from "@/lib/content";
import { TYPE_LABEL } from "@/lib/filters";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return renderOgImage({ label: "Work", title: "Project" });
  const { project } = found;
  return renderOgImage({ label: TYPE_LABEL[project.type], title: project.title, subtitle: project.summary });
}
