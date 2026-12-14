"use client";

import Link from "next/link";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig, socialLinks, stats } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { SocialButton } from "@/components/ui/social-button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-36 md:pt-44">
      <div className="container-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 text-sm uppercase tracking-[0.4em] text-accent"
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl"
            >
              {siteConfig.name}
              <span className="mt-4 block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                {siteConfig.shortIntro}
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-8 max-w-2xl text-lg leading-8 text-muted md:text-xl"
            >
              {siteConfig.headline} {siteConfig.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button asChild size="lg">
                <Link href="#projects">
                  View Projects
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={siteConfig.resumeHref} target="_blank">
                  <Download className="h-4 w-4" />
                  Download Resume
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {socialLinks.slice(0, 4).map((item) => (
                <SocialButton key={item.label} {...item} />
              ))}
            </motion.div>
            <div className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.3 + index * 0.08 }}
                  className="glass-panel p-5"
                >
                  <p className="text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14 }}
            className="relative mx-auto w-full max-w-[540px]"
          >
            <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-3xl" />
            <div className="glass-panel relative overflow-hidden rounded-[36px] p-6 md:p-8">
              <div className="grid gap-6">
                <div className="grid grid-cols-[1.25fr_0.75fr] gap-4">
                  <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-6">
                    <div className="h-44 rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.28),_transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4">
                      <div className="flex h-full items-end justify-between rounded-[18px] border border-white/10 bg-background/40 p-5">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-muted">
                            Current Focus
                          </p>
                          <p className="mt-3 text-xl font-semibold">
                            Premium product builds
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <span className="h-12 w-3 rounded-full bg-primary/60" />
                          <span className="h-16 w-3 rounded-full bg-accent/70" />
                          <span className="h-10 w-3 rounded-full bg-white/45" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-muted">
                        Stack
                      </p>
                      <div className="mt-4 space-y-3">
                        {["Next.js", "Node.js", "PostgreSQL"].map((item) => (
                          <div
                            key={item}
                            className="rounded-full bg-white/5 px-4 py-2 text-sm"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-muted">
                        Availability
                      </p>
                      <p className="mt-4 text-3xl font-semibold text-success">
                        Open
                      </p>
                      <p className="mt-2 text-sm text-muted">
                        {siteConfig.availability}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted">
                        Delivery Style
                      </p>
                      <p className="mt-2 text-lg font-medium">
                        Readable, scalable, recruiter-friendly
                      </p>
                    </div>
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent opacity-90" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
