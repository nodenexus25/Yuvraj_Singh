import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "./project-card";
import { WorkFilters } from "./work-grid";
import { countByFilter, sortProjects } from "@/lib/filters";
import type { Content } from "@/lib/schemas";

export function Work({ content, number }: { content: Content; number: string }) {
  const projects = sortProjects(content.projects);
  const showResults = content.site.showClientResults;
  return (
    <Reveal as="section" id="work" aria-labelledby="work-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="work-title" number={number} title="Some Things I've Built" />
      <div className="reveal-item">
        {/* Cards render once, on the server. The client part only switches data-filter. */}
        <WorkFilters counts={countByFilter(projects)}>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <li key={project.slug} data-slug={project.slug} data-type={project.type} className="work-item">
                <ProjectCard project={project} index={i} showResults={showResults} priority={i < 3} />
              </li>
            ))}
          </ul>
        </WorkFilters>
      </div>
    </Reveal>
  );
}
