import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";

export function CertificatesSection() {
  return (
    <AnimatedSection
      id="certificates"
      className="container-shell py-28 md:py-32"
    >
      <SectionTitle
        eyebrow="Certificates"
        title="Continuous learning that supports better engineering decisions."
        description="I invest in formal refreshers and practical learning so the delivery work stays current, grounded, and useful."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {certificates.map((certificate) => (
          <Link
            key={certificate.title}
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel group block p-6 transition hover:-translate-y-1"
          >
            <p className="text-sm uppercase tracking-[0.22em] text-accent">
              {certificate.year}
            </p>
            <h3 className="mt-4 text-xl font-semibold">{certificate.title}</h3>
            <p className="mt-3 text-sm text-muted">{certificate.issuer}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm text-foreground">
              View Credential
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </AnimatedSection>
  );
}
