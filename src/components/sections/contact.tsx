import Link from "next/link";
import { contactCards, siteConfig, socialLinks } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { SocialButton } from "@/components/ui/social-button";

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="container-shell py-28 md:py-32">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel p-8 md:p-10">
          <SectionTitle
            eyebrow="Contact"
            title="Let's build something thoughtful, useful, and built to last."
            description="Whether you need a premium portfolio, a product refresh, or a dependable full stack partner, I'm happy to talk through the goals and next steps."
          />
          <div className="mt-10 grid gap-4">
            {contactCards.map(({ title, value, href, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="flex items-center gap-4 rounded-[22px] border border-white/10 bg-white/5 p-4 transition hover:border-primary/50 hover:bg-white/10"
              >
                <div className="bg-primary/12 inline-flex h-11 w-11 items-center justify-center rounded-2xl text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm text-muted">{title}</p>
                  <p className="font-medium">{value}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <SocialButton key={item.label} {...item} />
            ))}
          </div>
        </div>

        <form
          className="glass-panel p-8 md:p-10"
          action={`mailto:${siteConfig.email}`}
          method="post"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium">Name</span>
              <input
                required
                name="name"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium">Email</span>
              <input
                required
                type="email"
                name="email"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-5 grid gap-2">
            <span className="text-sm font-medium">Subject</span>
            <input
              required
              name="subject"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
              placeholder="Project inquiry"
            />
          </label>
          <label className="mt-5 grid gap-2">
            <span className="text-sm font-medium">Message</span>
            <textarea
              required
              name="message"
              rows={7}
              className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
              placeholder="Tell me a bit about your project, goals, and timeline."
            />
          </label>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">
              Accessible, keyboard-friendly form with clear input structure.
            </p>
            <Button type="submit" size="lg">
              Send Message
            </Button>
          </div>
        </form>
      </div>
    </AnimatedSection>
  );
}
