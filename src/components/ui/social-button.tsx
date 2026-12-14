import Link from "next/link";
import type { SocialLink } from "@/types/portfolio";

export function SocialButton({ label, href, icon: Icon }: SocialLink) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  return (
    <Link
      href={href}
      aria-label={label}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground transition hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10"
    >
      <Icon className="h-4 w-4" />
    </Link>
  );
}
