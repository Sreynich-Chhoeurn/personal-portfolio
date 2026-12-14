"use client";

import dynamic from "next/dynamic";

const LegacyPortfolio = dynamic(
  () => import("@/legacy/portfolio").then((module) => module.LegacyPortfolio),
  { ssr: false },
);

export function LegacyPortfolioPage() {
  return <LegacyPortfolio />;
}
