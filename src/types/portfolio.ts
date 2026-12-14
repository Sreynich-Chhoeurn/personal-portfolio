import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type ProjectItem = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  stack: string[];
  features: string[];
  github: string;
  live: string;
  challenge: string;
  outcome: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type CertificateItem = {
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type SectionProps = {
  children?: ReactNode;
};
