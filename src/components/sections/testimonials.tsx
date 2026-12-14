import { testimonials } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";

export function TestimonialsSection() {
  return (
    <AnimatedSection className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="Testimonials"
        title="What collaborators say about the process."
        description="The strongest signal is usually how the work felt while it was being built: clear communication, steady execution, and confident launches."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="glass-panel p-7">
            <p className="text-lg leading-8 text-foreground/90">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-8">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-muted">{item.role}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </AnimatedSection>
  );
}
