import { AboutSection } from "@/components/sections/about";
import { CertificatesSection } from "@/components/sections/certificates";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { FAQSection } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { HeroReference } from "@/components/sections/hero-reference";
import { Navbar } from "@/components/sections/navbar";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { SkillsSection } from "@/components/sections/skills";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { BackToTop } from "@/components/ui/back-to-top";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export function PortfolioPage() {
  return (
    <>
      <ScrollProgress />
      <LoadingScreen />
      <div className="noise-overlay" />
      <div className="relative flex min-h-screen flex-col overflow-hidden">
        <AnimatedBackground />
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroReference />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <ServicesSection />
          <CertificatesSection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}
