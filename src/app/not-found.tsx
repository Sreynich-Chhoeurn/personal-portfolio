import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-screen items-center justify-center py-24">
      <div className="glass-panel max-w-xl p-10 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">404</p>
        <h1 className="mt-5 text-4xl font-semibold">
          This page stepped out of the timeline.
        </h1>
        <p className="mt-5 text-base leading-8 text-muted">
          The page you&apos;re looking for doesn&apos;t exist yet, has moved, or
          needs a new route.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </main>
  );
}
