import { services } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";

export function ServicesSection() {
  return (
    <AnimatedSection id="services" className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="Services"
        title="Flexible support across design-minded frontend work and robust technical delivery."
        description="I can join as a hands-on developer, a feature lead, or a reliable partner for modernizing and maintaining critical digital systems."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.map(({ title, description, icon: Icon }) => (
          <article key={title} className="glass-panel p-6">
            <div className="bg-primary/12 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
