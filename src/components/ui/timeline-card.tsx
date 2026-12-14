import type { ExperienceItem } from "@/types/portfolio";

export function TimelineCard({ item }: { item: ExperienceItem }) {
  return (
    <article className="glass-panel relative ml-6 p-6 md:ml-10">
      <div className="absolute -left-[34px] top-8 h-4 w-4 rounded-full border-4 border-background bg-accent shadow-[0_0_0_6px_rgba(6,182,212,0.14)]" />
      <div className="space-y-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-accent">
              {item.company}
            </p>
            <h3 className="mt-2 text-2xl font-semibold">{item.role}</h3>
          </div>
          <span className="text-sm text-muted">{item.period}</span>
        </div>
        <p className="text-sm leading-7 text-muted">{item.summary}</p>
        <ul className="grid gap-2 text-sm text-muted">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
