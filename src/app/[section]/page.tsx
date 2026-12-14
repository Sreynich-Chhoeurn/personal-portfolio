import { LegacyPortfolioPage } from "@/components/legacy-portfolio-page";

const portfolioSections = [
  "about",
  "skills",
  "projects",
  "resume",
  "contact",
] as const;

export function generateStaticParams() {
  return portfolioSections.map((section) => ({ section }));
}

export const dynamicParams = false;

export default function PortfolioSectionPage() {
  return <LegacyPortfolioPage />;
}
