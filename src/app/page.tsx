import { AppShell } from "@/components/layout/app-shell";

export default function HomePage() {
  return (
    <AppShell>
      <main className="flex flex-1 items-center justify-center px-6 py-16 sm:px-10">
        <div className="max-w-xl space-y-4 text-center">
          <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase">
            Personal portfolio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Foundation ready.
          </h1>
          <p className="text-base leading-7 text-zinc-600">
            The project structure is ready for your content, sections, and
            visual direction.
          </p>
        </div>
      </main>
    </AppShell>
  );
}
