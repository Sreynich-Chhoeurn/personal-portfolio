"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-card/90 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-lg bg-card px-4 py-3 text-sm font-medium text-foreground focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:ring-2 focus:ring-primary"
      >
        Skip to content
      </a>
      <div className="container-shell">
        <div
          className={cn(
            "flex min-h-[72px] items-center justify-between gap-5 transition duration-300 md:min-h-[82px]",
            scrolled && "md:min-h-[72px]",
          )}
        >
          <Link
            href="#home"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center"
          >
            <span className="bg-gradient-to-br from-primary via-primary to-accent bg-clip-text text-3xl font-extrabold tracking-[-0.16em] text-transparent md:text-4xl">
              SC
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-1 lg:flex"
          >
            {[{ label: "Home", href: "#home" }, ...navigation].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-primary xl:px-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <ThemeToggle />
            <Button
              asChild
              className="hidden rounded-2xl lg:inline-flex"
              size="md"
            >
              <Link href="#contact">Let&apos;s Talk</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <div className="sm:hidden">
              <ThemeToggle />
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary/50 hover:text-primary"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-border bg-card px-2 py-3 lg:hidden">
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="flex flex-col gap-2"
            >
              {[{ label: "Home", href: "#home" }, ...navigation].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-muted transition hover:bg-surface hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-2 w-full rounded-xl">
                <Link href="#contact" onClick={() => setOpen(false)}>
                  Contact Me
                </Link>
              </Button>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
