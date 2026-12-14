type SkillCardProps = {
  title: string;
  items: string[];
};

export function SkillCard({ title, items }: SkillCardProps) {
  return (
    <article className="glass-panel p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-sm text-accent">{items.length} skills</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
