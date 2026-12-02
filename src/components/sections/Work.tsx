import { workIntro } from "@/content/home";
import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkGrid } from "@/components/work/WorkGrid";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-pad relative bg-carbon">
      <div className="shell">
        <SectionHeader
          index="05"
          label="Work"
          id="work-title"
          title={
            <>
              Selected <em className="accent">concepts.</em>
            </>
          }
          intro={workIntro}
        />
        <WorkGrid projects={projects} />
      </div>
    </section>
  );
}
