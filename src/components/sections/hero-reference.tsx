"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig, socialLinks, stats } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { SocialButton } from "@/components/ui/social-button";

const reveal = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export function HeroReference() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40"
    >
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="max-w-3xl">
            <motion.p
              {...reveal}
              transition={{ duration: 0.45 }}
              className="inline-flex rounded-full bg-[#e5f4f6] px-4 py-2 text-sm font-semibold text-[#008b9c]"
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              {...reveal}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="mt-6 text-4xl font-extrabold tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
            >
              {siteConfig.name.split(" ")[0]}{" "}
              <span className="bg-gradient-to-r from-primary via-[#119caf] to-accent bg-clip-text text-transparent">
                {siteConfig.name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>
            <motion.p
              {...reveal}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 max-w-2xl text-xl leading-8 text-foreground md:text-2xl"
            >
              <strong className="font-bold text-primary">
                {siteConfig.shortIntro}
              </strong>{" "}
              specializing in modern front-end &amp; back-end solutions.
            </motion.p>
            <motion.p
              {...reveal}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg"
            >
              {siteConfig.description}
            </motion.p>
            <motion.div
              {...reveal}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="min-w-52 rounded-2xl">
                <Link href="#projects">
                  Explore My Projects <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="min-w-44 rounded-2xl border-primary/45 bg-transparent"
              >
                <Link href="#contact">
                  Request CV <Mail className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              {...reveal}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex gap-3"
            >
              {socialLinks.slice(0, 3).map((item) => (
                <SocialButton key={item.label} {...item} />
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute inset-x-8 inset-y-8 -rotate-3 rounded-[84px_26px_84px_26px] bg-gradient-to-br from-[#dff5ee] via-[#d4f0eb] to-[#c1e8f0]" />
            <div className="relative ml-8 overflow-hidden rounded-[84px_26px_84px_26px] border border-border bg-card p-3 shadow-[0_28px_60px_rgba(20,40,75,0.12)]">
              <Image
                src="/profile-avatar.svg"
                alt={`${siteConfig.name} profile illustration`}
                width={800}
                height={1000}
                priority
                className="h-auto w-full rounded-[70px_18px_70px_18px]"
              />
            </div>
            <div className="absolute -left-2 bottom-5 max-w-[230px] rounded-2xl border border-border bg-card px-5 py-4 shadow-soft sm:left-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Current focus
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-foreground">
                Turning ideas into real solutions.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-[#f0f9f8] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-border px-6 py-5 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 sm:[&:nth-child(odd)]:border-r"
            >
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
