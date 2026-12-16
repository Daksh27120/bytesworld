export type ServiceIconKey =
  | "code"
  | "globe"
  | "layers"
  | "smartphone"
  | "brain"
  | "cloud"
  | "palette"
  | "compass";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  homeSummary: string;
  description: string;
  icon: ServiceIconKey;
  featuredOnHome: boolean;
  technologies: string[];
  capabilities: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-development",
    title: "Software Development",
    shortTitle: "Software Development",
    homeSummary:
      "Custom desktop, backend, and enterprise software systems engineered for maintainability, security, and clear business workflows.",
    description:
      "We architect and build reliable software applications tailored to operational requirements. From modular backend services to internal business platforms, our engineering process emphasizes clean architecture, automated testing, and long-term maintainability.",
    icon: "code",
    featuredOnHome: true,
    technologies: ["TypeScript", "Python", "Java", "Node.js", "PostgreSQL"],
    capabilities: [
      "Custom business workflow and automation applications",
      "RESTful API design and modular service architecture",
      "Role-based access control and data validation layers",
      "Automated test suites and maintainable codebases",
    ],
    deliverables: [
      "System architecture blueprint",
      "Production source repository & documentation",
      "API contracts and deployment configuration",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    homeSummary:
      "Fast, accessible, SEO-ready web platforms built with modern React and Next.js architectures.",
    description:
      "We design and develop responsive web experiences ranging from corporate digital flagships to interactive web portals. Every build prioritizes Core Web Vitals, semantic HTML, responsive layouts, and polished visual hierarchy.",
    icon: "globe",
    featuredOnHome: true,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    capabilities: [
      "Server-rendered and statically optimized Next.js App Router sites",
      "Responsive multi-device UI systems with accessible navigation",
      "Technical SEO structure, metadata, and structured sitemaps",
      "Performance-tuned asset delivery and smooth micro-interactions",
    ],
    deliverables: [
      "Responsive web application",
      "Component library and design tokens",
      "SEO metadata and deployment pipeline",
    ],
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    shortTitle: "Full Stack Development",
    homeSummary:
      "End-to-end web products uniting refined frontend interfaces with secure server APIs and structured data layers.",
    description:
      "Our full-stack engineering combines intuitive client interfaces with resilient server-side logic, authentication workflows, and structured data persistence. We deliver cohesive applications where frontend speed and backend integrity work hand in hand.",
    icon: "layers",
    featuredOnHome: false,
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    capabilities: [
      "End-to-end application architecture from UI to API layer",
      "Secure session authentication and server-side authorization",
      "Relational data modeling and query optimization",
      "Integrated dashboards, reporting views, and admin workflows",
    ],
    deliverables: [
      "Unified full-stack application",
      "Database schema & API documentation",
      "End-to-end verification and environment setup",
    ],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Application Development",
    homeSummary:
      "Cross-platform mobile experiences crafted for responsive performance, intuitive touch flows, and reliable sync.",
    description:
      "We build modern mobile applications designed around real user journeys, offline resilience, and consistent cross-platform behavior. From early prototypes to production app architectures, we focus on clarity and responsiveness.",
    icon: "smartphone",
    featuredOnHome: true,
    technologies: ["React Native", "TypeScript", "REST APIs", "Node.js"],
    capabilities: [
      "Cross-platform iOS and Android interface engineering",
      "Secure API integration and token-based mobile authentication",
      "Responsive layouts tailored for varied mobile form factors",
      "Smooth navigation patterns and native capability integration",
    ],
    deliverables: [
      "Cross-platform mobile codebase",
      "API integration and state architecture",
      "Release build configuration guide",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "AI and Machine Learning",
    shortTitle: "Artificial Intelligence",
    homeSummary:
      "Practical AI workflows, intelligent automation, and data-driven features integrated responsibly into modern products.",
    description:
      "We help organizations adopt practical AI capabilities—from intelligent document workflows and search assistants to predictive data pipelines—grounded in measurable utility, privacy boundaries, and clear human oversight.",
    icon: "brain",
    featuredOnHome: true,
    technologies: ["Python", "TypeScript", "LLM APIs", "Data Pipelines"],
    capabilities: [
      "Intelligent workflow automation and semantic search integration",
      "Structured data extraction, classification, and summarization",
      "Python-based data preprocessing and model evaluation pipelines",
      "Guardrailed AI interfaces with transparent fallback handling",
    ],
    deliverables: [
      "AI capability prototype or service integration",
      "Evaluation methodology and prompt/pipeline specs",
      "Operational safety and usage documentation",
    ],
  },
  {
    slug: "cloud-computing-devops",
    title: "Cloud Computing and DevOps",
    shortTitle: "Cloud Computing and DevOps",
    homeSummary:
      "Automated CI/CD pipelines, containerized workloads, and resilient cloud environments built for confident releases.",
    description:
      "We streamline how software ships and runs in production. Using containerization, version-controlled infrastructure practices, and automated build pipelines, we help teams deploy reliably and maintain visibility across environments.",
    icon: "cloud",
    featuredOnHome: true,
    technologies: ["Docker", "AWS", "GitHub Actions", "Vercel", "Linux"],
    capabilities: [
      "Containerized application packaging with Docker",
      "Automated CI/CD build, lint, and test pipelines on GitHub",
      "Cloud deployment architecture and environment secret hygiene",
      "Monitoring readiness and reproducible staging workflows",
    ],
    deliverables: [
      "Container & CI/CD configuration",
      "Environment setup and deployment runbook",
      "Security and secret management checklist",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    homeSummary:
      "Human-centered product design, clean visual systems, and interactive prototypes that turn complexity into clarity.",
    description:
      "Great software begins with clear user understanding. We design structured information architectures, accessible component libraries, and cohesive visual systems that align product goals with effortless user journeys.",
    icon: "palette",
    featuredOnHome: true,
    technologies: ["Design Systems", "Wireframing", "Tailwind CSS", "Accessibility"],
    capabilities: [
      "User flow mapping and information architecture",
      "Scalable component libraries and typographic systems",
      "Accessible color contrast and keyboard-friendly interactions",
      "High-contrast dark and light interface design",
    ],
    deliverables: [
      "Design system tokens and layout specifications",
      "Interactive UI components ready for engineering",
      "Usability and accessibility audit notes",
    ],
  },
  {
    slug: "software-consulting",
    title: "Software Consulting",
    shortTitle: "Software Consulting",
    homeSummary:
      "Pragmatic technical architecture reviews, stack selection, and engineering roadmaps for growing teams.",
    description:
      "We partner with teams to evaluate technical tradeoffs, modernize legacy architectures, and establish clean engineering standards. Our consulting engagements focus on practical recommendations that reduce complexity and accelerate delivery.",
    icon: "compass",
    featuredOnHome: false,
    technologies: ["Architecture", "Next.js", "TypeScript", "Cloud", "Security"],
    capabilities: [
      "Codebase audits and technical debt prioritization",
      "Architecture planning and technology stack evaluation",
      "Security posture and authentication workflow reviews",
      "Engineering workflow and developer experience improvements",
    ],
    deliverables: [
      "Technical assessment and architecture report",
      "Prioritized implementation roadmap",
      "Engineering standards and review guidelines",
    ],
  },
];

export const HOME_SERVICES = SERVICES.filter((service) => service.featuredOnHome);
