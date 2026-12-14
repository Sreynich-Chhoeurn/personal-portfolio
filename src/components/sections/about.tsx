import Image from "next/image";
import { aboutHighlights, siteConfig } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionTitle } from "@/components/ui/section-title";

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="container-shell py-28 md:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="overflow-hidden p-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10">
            <Image
              src="/profile-avatar.svg"
              alt={siteConfig.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </GlassCard>
        <div className="space-y-8">
          <SectionTitle
            eyebrow="About Me"
            title="A full stack partner for ambitious teams and thoughtful products."
            description="I blend product-minded frontend execution with dependable backend engineering so every launch feels polished, useful, and sustainable."
          />
          <div className="grid gap-5 md:grid-cols-2">
            <GlassCard className="p-6">
              <p className="text-sm text-muted">Years of Experience</p>
              <p className="mt-3 text-4xl font-semibold">
                {siteConfig.yearsExperience}
              </p>
            </GlassCard>
            <GlassCard className="p-6">
              <p className="text-sm text-muted">Education</p>
              <p className="mt-3 text-xl font-semibold">
                {siteConfig.education}
              </p>
            </GlassCard>
          </div>
          <GlassCard className="p-7">
            <p className="text-sm uppercase tracking-[0.28em] text-accent">
              Career Summary
            </p>
            <p className="mt-5 text-base leading-8 text-muted">
              Over the past several years, I&apos;ve helped startups, agencies,
              and product teams turn business goals into clean interfaces,
              dependable APIs, and launch-ready digital experiences. I enjoy
              building systems that feel premium to users and calm to maintain
              for teams.
            </p>
            <div className="mt-6 grid gap-3">
              {aboutHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-muted"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
