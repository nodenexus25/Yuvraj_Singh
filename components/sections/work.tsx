import { Suspense } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaticWorkGrid, WorkGrid } from "./work-grid";
import { sortProjects } from "@/lib/filters";
import type { Content } from "@/lib/schemas";

export function Work({ content, number }: { content: Content; number: string }) {
  const projects = sortProjects(content.projects);
  const showResults = content.site.showClientResults;
  return (
    <Reveal as="section" id="work" aria-labelledby="work-title" className="py-[clamp(4.5rem,9vw,6rem)]">
      <SectionHeading id="work-title" number={number} title="Some Things I've Built" />
      <div className="reveal-item">
        <Suspense fallback={<StaticWorkGrid projects={projects} showResults={showResults} />}>
          <WorkGrid projects={projects} showResults={showResults} />
        </Suspense>
      </div>
    </Reveal>
  );
}
