import Link from "next/link";
import { navigation } from "@/constants/navigation";
import { siteConfig, socialLinks } from "@/data/portfolio";
import { SocialButton } from "@/components/ui/social-button";

export function Footer() {
  return (
    <footer className="container-shell pb-10 pt-8">
      <div className="glass-panel flex flex-col gap-8 px-6 py-8 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xl font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted">{siteConfig.shortIntro}</p>
          <p className="mt-4 text-sm text-muted">
            Copyright {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3">
          {socialLinks.slice(0, 4).map((item) => (
            <SocialButton key={item.label} {...item} />
          ))}
        </div>
      </div>
    </footer>
  );
}
