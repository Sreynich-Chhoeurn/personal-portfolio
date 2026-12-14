import { experiences } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";
import { TimelineCard } from "@/components/ui/timeline-card";

export function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="Experience"
        title="A delivery track record shaped by performance, polish, and trust."
        description="I enjoy shipping across disciplines, tightening the details, and creating systems that make future product work easier."
      />
      <div className="relative mt-16 space-y-8 before:absolute before:left-[7px] before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-primary before:via-accent before:to-transparent before:content-[''] md:before:left-3">
        {experiences.map((item) => (
          <TimelineCard key={`${item.company}-${item.role}`} item={item} />
        ))}
      </div>
    </AnimatedSection>
  );
}
