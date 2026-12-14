import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="container-shell min-h-screen py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Button asChild variant="ghost" size="lg" className="mb-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </Button>
        <article className="glass-panel overflow-hidden">
          <div className="relative h-[320px] border-b border-white/10 md:h-[420px]">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>
          <div className="space-y-10 p-8 md:p-12">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.26em] text-accent">
                {project.tagline}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                {project.name}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-muted md:text-lg">
                {project.description}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  Challenge
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  Outcome
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  Technology Stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href={project.live} target="_blank" rel="noreferrer">
                      <ArrowUpRight className="h-4 w-4" />
                      Live Demo
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </Link>
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent">
                  Key Features
                </p>
                <div className="mt-4 grid gap-3">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-sm text-muted"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
