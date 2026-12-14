import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectItem } from "@/types/portfolio";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="glass-panel group overflow-hidden">
      <div className="relative h-64 overflow-hidden border-b border-white/10">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>
      <div className="space-y-5 p-7">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-accent">
            {project.tagline}
          </p>
          <h3 className="text-2xl font-semibold">{project.name}</h3>
          <p className="text-sm leading-7 text-muted">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
            >
              {item}
            </span>
          ))}
        </div>
        <ul className="grid gap-2 text-sm text-muted">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={`/projects/${project.slug}`}>Project Details</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href={project.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" />
              GitHub
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href={project.live} target="_blank" rel="noreferrer">
              <ArrowUpRight className="h-4 w-4" />
              Live Demo
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
