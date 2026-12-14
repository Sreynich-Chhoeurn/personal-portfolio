import { skillCategories } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";
import { SkillCard } from "@/components/ui/skill-card";

export function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="Skills"
        title="A balanced stack for product velocity, reliability, and growth."
        description="From frontend architecture to backend systems and infrastructure, I focus on tools that support strong delivery and maintainable software."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillCard
            key={category.title}
            title={category.title}
            items={category.items}
          />
        ))}
      </div>
    </AnimatedSection>
  );
}
