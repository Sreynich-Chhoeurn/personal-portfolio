import { projects } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionTitle } from "@/components/ui/section-title";

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="Featured Projects"
        title="Selected work with product depth, visual clarity, and measurable outcomes."
        description="Each project focuses on turning complexity into calm experiences, whether that means dashboards, storefronts, or internal operations tools."
      />
      <div className="mt-14 grid gap-8 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </AnimatedSection>
  );
}
