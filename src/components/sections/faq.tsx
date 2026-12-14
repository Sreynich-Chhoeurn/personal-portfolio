"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionTitle } from "@/components/ui/section-title";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <AnimatedSection className="container-shell py-28 md:py-32">
      <SectionTitle
        eyebrow="FAQ"
        title="Common questions before we start."
        description="A few quick answers about collaboration style, scope, and how I usually plug into teams."
      />
      <div className="mt-14 space-y-4">
        {faqs.map((item, index) => {
          const open = openIndex === index;
          return (
            <div key={item.question} className="glass-panel overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className="text-base font-medium md:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn("h-5 w-5 transition", open && "rotate-180")}
                />
              </button>
              {open ? (
                <p className="px-6 pb-6 text-sm leading-7 text-muted">
                  {item.answer}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
