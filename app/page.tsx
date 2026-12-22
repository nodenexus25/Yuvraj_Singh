import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Work } from "@/components/sections/work";
import { Services } from "@/components/sections/services";
import { OpenSource } from "@/components/sections/open-source";
import { Kudos } from "@/components/sections/kudos";
import { Contact } from "@/components/sections/contact";
import { getContent, getSections, sectionNumber } from "@/lib/content";
import { jsonLdString, personJsonLd, studioJsonLd } from "@/lib/seo";

export default async function Home() {
  const content = await getContent();
  const sections = getSections(content);
  const n = (id: Parameters<typeof sectionNumber>[1]) => sectionNumber(sections, id);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString([personJsonLd(content), studioJsonLd(content)]) }}
      />
      <Hero content={content} />
      <About content={content} number={n("about")} />
      <Experience content={content} number={n("experience")} />
      <Education content={content} number={n("education")} />
      <Work content={content} number={n("work")} />
      <Services content={content} number={n("services")} />
      <OpenSource content={content} number={n("open-source")} />
      <Kudos content={content} number={n("kudos")} />
      <Contact content={content} number={n("contact")} />
    </>
  );
}
