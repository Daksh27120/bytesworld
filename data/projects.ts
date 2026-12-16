export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  isDemo: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  highlights: string[];
  architectureNotes: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "pulseops-cloud-telemetry",
    title: "PulseOps Cloud Console",
    category: "Cloud & DevOps",
    isDemo: true,
    shortDescription:
      "Illustrative demonstration platform showcasing real-time service health monitoring, deployment pipelines, and alert routing.",
    fullDescription:
      "PulseOps Cloud Console is an illustrative demonstration project designed to show how BytesWorld structures multi-service observability dashboards. It demonstrates clean data density, status hierarchies, and role-aware operational views.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Docker", "AWS"],
    image: "/images/projects/pulseops.svg",
    imageAlt: "Illustrative dashboard preview for PulseOps Cloud Console",
    highlights: [
      "Unified service status overview with clear latency and uptime indicators",
      "Deployment pipeline timeline with environment promotion states",
      "Accessible dark-mode operational workspace built for clarity",
    ],
    architectureNotes: [
      "Modular React Server Components paired with typed telemetry adapters",
      "Strict separation between public marketing views and authenticated workspace routes",
      "Container-ready build structure suitable for cloud deployment",
    ],
  },
  {
    slug: "lexiflow-ai-workspace",
    title: "LexiFlow Knowledge Assistant",
    category: "Artificial Intelligence",
    isDemo: true,
    shortDescription:
      "Illustrative demonstration application highlighting structured document summarization, citation linking, and workflow automation.",
    fullDescription:
      "LexiFlow Knowledge Assistant is an illustrative AI interface concept demonstrating how teams can organize technical documentation and extract structured answers with verifiable source references.",
    technologies: ["Python", "Next.js", "TypeScript", "PostgreSQL"],
    image: "/images/projects/lexiflow.svg",
    imageAlt: "Illustrative interface preview for LexiFlow Knowledge Assistant",
    highlights: [
      "Clean split-pane reading and synthesis workspace",
      "Source-anchored summaries designed to support human verification",
      "Structured metadata tagging for internal knowledge bases",
    ],
    architectureNotes: [
      "Python document processing pipeline decoupled from the web presentation layer",
      "Typed API boundary for predictable schema validation",
      "Guardrailed output formatting with explicit confidence indicators",
    ],
  },
  {
    slug: "finledger-enterprise-portal",
    title: "FinLedger Operations Portal",
    category: "Full Stack Web",
    isDemo: true,
    shortDescription:
      "Illustrative demonstration portal for multi-team approval workflows, audit trails, and role-scoped reporting.",
    fullDescription:
      "FinLedger Operations Portal serves as an illustrative blueprint for high-trust internal web portals. It demonstrates clean table ergonomics, audit-ready activity logs, and structured permission boundaries.",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    image: "/images/projects/finledger.svg",
    imageAlt: "Illustrative UI preview for FinLedger Operations Portal",
    highlights: [
      "Structured approval queues with clear status badges and filters",
      "Server-enforced access boundaries and session verification",
      "Export-ready reporting layouts designed for operational teams",
    ],
    architectureNotes: [
      "Server-validated request handlers with explicit role verification",
      "Reusable UI component primitives built with accessibility in mind",
      "Clean separation of business validation logic from view templates",
    ],
  },
  {
    slug: "eduforge-learning-hub",
    title: "EduForge Practical Lab Hub",
    category: "EdTech & Portal",
    isDemo: true,
    shortDescription:
      "Illustrative demonstration workspace for structured project tracks, milestone reviews, and verifiable completion credentials.",
    fullDescription:
      "EduForge Practical Lab Hub illustrates BytesWorld's approach to practical technology education—combining clear curriculum milestones, project briefs, and verifiable completion records inside a focused student interface.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PDF Generation"],
    image: "/images/projects/eduforge.svg",
    imageAlt: "Illustrative preview for EduForge Practical Lab Hub",
    highlights: [
      "Milestone-driven project tracker for guided practical learning",
      "Private student portal architecture with server-side session cookies",
      "Verifiable certificate lookup with minimal public data exposure",
    ],
    architectureNotes: [
      "Zero-client-leakage server repository pattern for private student data",
      "On-demand PDF certificate rendering protected by ownership checks",
      "Responsive sidebar navigation designed for desktop and mobile learners",
    ],
  },
];
