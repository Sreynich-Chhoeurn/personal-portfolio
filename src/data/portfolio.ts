import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Braces,
  Database,
  Facebook,
  Github,
  Globe,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type {
  CertificateItem,
  ExperienceItem,
  FAQItem,
  ProjectItem,
  ServiceItem,
  SkillCategory,
  SocialLink,
  Stat,
  Testimonial,
} from "@/types/portfolio";

export const siteConfig = {
  name: "Sreynich Chhoeurn",
  shortIntro: "Gen Z Full-Stack Developer",
  headline: "Specializing in modern front-end and back-end solutions.",
  description:
    "I build clean, scalable, and user-friendly web applications with a passion for technology, problem solving, and continuous learning.",
  location: "Phnom Penh, Cambodia",
  email: "sreynich.chhoeurn.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/sreynich-chhoeurn-a92119401/",
  github: "https://github.com/Sreynich-Chhoeurn",
  facebook: "https://facebook.com/sreynich.chhoeurn",
  resumeHref: "/resume.pdf",
  yearsExperience: "6+",
  education: "B.Sc. in Computer Science",
  availability: "Available for freelance and full-time roles",
};

export const stats: Stat[] = [
  { value: "24+", label: "Products launched" },
  { value: "98%", label: "Client satisfaction" },
  { value: "12", label: "Enterprise integrations" },
  { value: "<1.8s", label: "Avg. page speed" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vue.js",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Laravel",
      "PHP",
      "REST API",
      "Authentication",
      "Microservices",
    ],
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL", "Redis", "Prisma", "Data Modeling"],
  },
  {
    title: "Cloud",
    items: ["Vercel", "Docker", "Linux", "CI/CD", "Monitoring", "Caching"],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub Actions",
      "Figma",
      "Postman",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    title: "CMS",
    items: ["WordPress", "Headless CMS", "SEO", "Content Modeling"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Northstar Studio",
    role: "Senior Full Stack Developer",
    period: "2023 - Present",
    summary:
      "Leading delivery for product launches across B2B SaaS and marketing platforms with a focus on architecture, UX, and performance.",
    highlights: [
      "Reduced average page load time by 42% across core marketing funnels.",
      "Built a reusable design system powering 5 product teams.",
      "Mentored junior engineers and introduced release checklists.",
    ],
  },
  {
    company: "Orbit Commerce",
    role: "Full Stack Engineer",
    period: "2021 - 2023",
    summary:
      "Delivered commerce workflows, order automation, and dashboard tooling for high-volume online brands.",
    highlights: [
      "Shipped a modular admin suite for fulfillment and reporting.",
      "Implemented resilient API integrations for payment and shipping systems.",
      "Improved deployment confidence with staged release automation.",
    ],
  },
  {
    company: "Pixel Foundry",
    role: "Frontend Developer",
    period: "2019 - 2021",
    summary:
      "Built polished interfaces for startup clients while partnering closely with designers and founders.",
    highlights: [
      "Created accessible component libraries for rapid client delivery.",
      "Translated complex Figma prototypes into responsive production UI.",
      "Raised Lighthouse performance scores above 95 on launch builds.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "atlas-finance",
    name: "Atlas Finance",
    tagline: "Investor-facing analytics portal for modern finance teams",
    description:
      "A premium data dashboard for executives to monitor revenue, runway, and portfolio health with real-time operational signals.",
    image: "/projects/atlas-finance.svg",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    features: [
      "Live KPI dashboards",
      "Role-based reports",
      "CSV exports",
      "Audit-friendly activity trails",
    ],
    github: "https://github.com/yourprofile/atlas-finance",
    live: "https://atlas-finance-demo.vercel.app",
    challenge:
      "Finance stakeholders needed one source of truth without sacrificing clarity or performance.",
    outcome:
      "Delivered a dashboard experience that helped reduce manual reporting time by 70%.",
  },
  {
    slug: "pulse-commerce",
    name: "Pulse Commerce",
    tagline: "Headless storefront designed for high-converting campaigns",
    description:
      "An end-to-end commerce experience with editorial storytelling, fast category browsing, and optimized checkout journeys.",
    image: "/projects/pulse-commerce.svg",
    stack: ["React", "Next.js", "Node.js", "Stripe", "WordPress"],
    features: [
      "Campaign landing pages",
      "Content-driven merchandising",
      "Checkout analytics",
      "CMS authoring flow",
    ],
    github: "https://github.com/yourprofile/pulse-commerce",
    live: "https://pulse-commerce-demo.vercel.app",
    challenge:
      "The brand needed a faster storefront without losing flexibility for content teams.",
    outcome:
      "Improved conversion rates and reduced content publishing time through a headless setup.",
  },
  {
    slug: "ops-nexus",
    name: "Ops Nexus",
    tagline: "Operations command center for distributed service teams",
    description:
      "A workflow platform for task coordination, maintenance tracking, and SLA visibility across technical support teams.",
    image: "/projects/ops-nexus.svg",
    stack: ["Next.js", "Laravel", "MySQL", "Docker", "REST API"],
    features: [
      "Timeline tracking",
      "Service queues",
      "Internal documentation",
      "Escalation workflows",
    ],
    github: "https://github.com/yourprofile/ops-nexus",
    live: "https://ops-nexus-demo.vercel.app",
    challenge:
      "Service managers struggled to see bottlenecks and team workload in one place.",
    outcome:
      "Unified operations data into a single workspace that improved response coordination.",
  },
];

export const services: ServiceItem[] = [
  {
    title: "Web Development",
    description:
      "Marketing sites, dashboards, and product experiences with strong UX and fast delivery.",
    icon: Globe,
  },
  {
    title: "Backend Development",
    description:
      "Reliable APIs, business logic, background jobs, and integrations that scale cleanly.",
    icon: Braces,
  },
  {
    title: "UI Development",
    description:
      "Design-system-minded frontend implementation with crisp interaction details.",
    icon: Layers3,
  },
  {
    title: "API Development",
    description:
      "Well-structured REST services with clear contracts, validation, and observability.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Database Design",
    description:
      "Schema planning, query optimization, and maintainable data models for product teams.",
    icon: Database,
  },
  {
    title: "WordPress Development",
    description:
      "Flexible CMS implementations for editorial teams that need speed without lock-in.",
    icon: Wrench,
  },
  {
    title: "System Maintenance",
    description:
      "Performance tuning, release hardening, bug fixing, and long-term platform support.",
    icon: Settings2,
  },
];

export const certificates: CertificateItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    credentialUrl: "https://aws.amazon.com/certification/",
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta",
    year: "2024",
    credentialUrl:
      "https://www.coursera.org/professional-certificates/meta-front-end-developer",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2023",
    credentialUrl: "https://www.freecodecamp.org/certification/",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
  { label: "GitHub", href: siteConfig.github, icon: Github },
  { label: "Facebook", href: siteConfig.facebook, icon: Facebook },
  { label: "Location", href: "#contact", icon: MapPin },
];

export const aboutHighlights = [
  "Build accessible interfaces with premium product polish.",
  "Translate business requirements into maintainable systems.",
  "Balance elegant frontend work with pragmatic backend delivery.",
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Alex consistently brings calm, thoughtful execution to complex product launches. The final work always feels sharper than the original brief.",
    name: "Maya Chen",
    role: "Product Director, Northstar Studio",
  },
  {
    quote:
      "From architecture to animation detail, every decision felt intentional. Collaboration was smooth and deeply professional.",
    name: "Daniel Ortiz",
    role: "Founder, Pulse Commerce",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "What types of projects do you usually take on?",
    answer:
      "I focus on premium marketing sites, SaaS interfaces, internal tools, API-backed products, and performance improvement work.",
  },
  {
    question: "Can you work with an existing design system or codebase?",
    answer:
      "Yes. I can integrate into established product teams, extend existing systems, or modernize legacy apps without disrupting delivery.",
  },
  {
    question: "Do you handle both frontend and backend delivery?",
    answer:
      "Yes. I work across UI architecture, backend services, databases, and deployment pipelines depending on project needs.",
  },
];

export const contactCards = [
  {
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    title: "Location",
    value: siteConfig.location,
    href: "#contact",
    icon: MapPin,
  },
  {
    title: "Availability",
    value: siteConfig.availability,
    href: "#contact",
    icon: ShieldCheck,
  },
  {
    title: "Response",
    value: "Typically within 24 hours",
    href: "#contact",
    icon: BadgeCheck,
  },
];

export const sectionIcons = {
  about: Award,
};
