export interface InternshipProgram {
  id: string;
  slug: string;
  name: string;
  duration: string;
  level: "Beginner to Intermediate" | "Intermediate" | "Foundational";
  shortDescription: string;
  overview: string;
  learningObjectives: string[];
  skillsCovered: string[];
  technologies: string[];
  eligibility: string[];
  projectsAndAssignments: string[];
  certificateEligibility: string;
  featuredOnHome: boolean;
}

export const INTERNSHIP_PROGRAMS: InternshipProgram[] = [
  {
    id: "WEB001",
    slug: "web-development-internship",
    name: "Web Development Internship",
    duration: "6 Weeks",
    level: "Beginner to Intermediate",
    shortDescription:
      "Build responsive, accessible, and production-structured websites using modern HTML, CSS, JavaScript, React, and Next.js.",
    overview:
      "This sample program introduces practical frontend and modern web engineering workflows. Participants progress from semantic markup and responsive layout architecture to component-driven interfaces and deployment readiness.",
    learningObjectives: [
      "Structure accessible, semantic HTML documents and responsive Tailwind CSS layouts",
      "Build modular interactive UI components using React and TypeScript",
      "Implement multi-page routing, metadata, and clean navigation flows in Next.js",
      "Use Git and GitHub workflows for version control and code reviews",
    ],
    skillsCovered: [
      "Semantic HTML5 & Modern CSS",
      "Responsive Grid & Flexbox",
      "JavaScript & TypeScript",
      "React Components",
      "Next.js App Router",
      "Git & GitHub",
    ],
    technologies: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js", "Git"],
    eligibility: [
      "Students or aspiring developers with basic familiarity in programming fundamentals",
      "Personal computer with reliable internet access and ability to commit weekly project time",
      "Interest in building real, reviewable web interfaces",
    ],
    projectsAndAssignments: [
      "Responsive company landing page with accessible navigation and semantic structure",
      "Interactive multi-view web catalog with filtering and clean state management",
      "Final capstone web application deployed and documented in a GitHub repository",
    ],
    certificateEligibility:
      "Participants who complete all assigned practical modules, submit the capstone project for review, and receive administrator approval are eligible for a BytesWorld Certificate of Completion.",
    featuredOnHome: true,
  },
  {
    id: "FSD001",
    slug: "full-stack-development-internship",
    name: "Full Stack Development Internship",
    duration: "8 Weeks",
    level: "Intermediate",
    shortDescription:
      "Design and ship end-to-end web applications uniting React interfaces, typed API routes, authentication, and structured data layers.",
    overview:
      "This sample program focuses on end-to-end application engineering. Learners connect responsive frontend architectures with server-side validation, authentication workflows, and structured backend data handling.",
    learningObjectives: [
      "Architect full-stack web features across client and server boundaries",
      "Design typed API endpoints with input validation and proper HTTP error handling",
      "Implement secure session authentication and server-side authorization checks",
      "Structure relational data models and clean repository patterns",
    ],
    skillsCovered: [
      "Full-Stack Architecture",
      "Next.js App Router & APIs",
      "Node.js & TypeScript",
      "Database Modeling",
      "Session Security",
      "Deployment Workflows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "GitHub"],
    eligibility: [
      "Prior exposure to JavaScript/HTML/CSS and basic web development concepts",
      "Comfort working in a command-line environment and writing modular code",
    ],
    projectsAndAssignments: [
      "RESTful API service with strict request validation and structured error responses",
      "Authenticated portal dashboard with server-enforced access control",
      "Capstone full-stack web application with documentation and deployment setup",
    ],
    certificateEligibility:
      "Awarded upon successful completion of all milestone deliverables, code walkthroughs, and final administrator verification.",
    featuredOnHome: true,
  },
  {
    id: "PYT001",
    slug: "python-programming-internship",
    name: "Python Programming Internship",
    duration: "6 Weeks",
    level: "Foundational",
    shortDescription:
      "Strengthen core software engineering skills in Python through scripting, API consumption, testing, and clean backend modules.",
    overview:
      "This sample program builds solid Python programming fluency with an emphasis on real-world software engineering practices—clean data structures, file processing, automated testing, and backend scripting.",
    learningObjectives: [
      "Write idiomatic, modular Python code using functions, classes, and type hints",
      "Process structured JSON/CSV datasets and build reliable CLI utilities",
      "Consume external APIs safely with error handling and logging",
      "Write automated unit tests using standard Python testing tools",
    ],
    skillsCovered: [
      "Python Fundamentals & OOP",
      "Data Structures",
      "File & JSON Processing",
      "API Integration",
      "Unit Testing",
      "CLI Tooling",
    ],
    technologies: ["Python", "Pytest", "JSON", "REST APIs", "Git", "GitHub"],
    eligibility: [
      "Beginners or students looking to solidify practical programming skills",
      "No prior Python experience required, though basic logical reasoning helps",
    ],
    projectsAndAssignments: [
      "Command-line automation utility for structured data validation and reporting",
      "API client module with automated test coverage",
      "Capstone Python backend or automation project with clear documentation",
    ],
    certificateEligibility:
      "Granted after completing weekly coding exercises, passing project reviews, and receiving administrator sign-off.",
    featuredOnHome: true,
  },
  {
    id: "JAV001",
    slug: "java-development-internship",
    name: "Java Development Internship",
    duration: "8 Weeks",
    level: "Intermediate",
    shortDescription:
      "Master object-oriented design, backend service patterns, exception handling, and structured Java application architecture.",
    overview:
      "This sample program focuses on building structured, maintainable Java software. Participants practice object-oriented architecture, collections, layered service design, and relational persistence concepts.",
    learningObjectives: [
      "Apply object-oriented design principles, interfaces, and clean package structures",
      "Use Java Collections, streams, and robust exception handling patterns",
      "Structure layered backend services separating domain logic from data access",
      "Write unit tests and manage builds cleanly with Git version control",
    ],
    skillsCovered: [
      "Object-Oriented Design",
      "Core Java & Streams",
      "Backend Service Layers",
      "SQL & Persistence",
      "Unit Testing",
      "Git Workflows",
    ],
    technologies: ["Java", "SQL", "PostgreSQL", "Git", "GitHub"],
    eligibility: [
      "Familiarity with basic programming syntax (variables, loops, functions)",
      "Interest in backend engineering and structured enterprise-style software",
    ],
    projectsAndAssignments: [
      "Object-oriented domain modeling assignment with unit tests",
      "Layered data management service connected to structured storage",
      "Capstone Java backend application with documented architecture",
    ],
    certificateEligibility:
      "Issued upon completion of practical assignments, final code review, and administrator approval.",
    featuredOnHome: false,
  },
  {
    id: "AIM001",
    slug: "artificial-intelligence-internship",
    name: "Artificial Intelligence Internship",
    duration: "8 Weeks",
    level: "Intermediate",
    shortDescription:
      "Explore applied AI engineering, prompt workflows, structured extraction, and practical Python-based intelligent applications.",
    overview:
      "This sample program bridges foundational AI concepts with practical software engineering. Participants learn how intelligent features are evaluated, integrated into web backends, and bounded by responsible design.",
    learningObjectives: [
      "Understand applied machine learning concepts and modern AI API workflows",
      "Build Python pipelines for text classification, summarization, and structured output",
      "Design evaluation checks to measure reliability and edge-case behavior",
      "Integrate AI features cleanly into a user-facing web interface",
    ],
    skillsCovered: [
      "Applied AI Engineering",
      "Python Pipelines",
      "Structured Outputs",
      "Evaluation & Guardrails",
      "API Integration",
      "Web UI Integration",
    ],
    technologies: ["Python", "TypeScript", "Next.js", "REST APIs", "Git"],
    eligibility: [
      "Working knowledge of Python and basic familiarity with APIs",
      "Curiosity about building practical, verifiable AI-assisted tools",
    ],
    projectsAndAssignments: [
      "Structured document extraction and classification script in Python",
      "Evaluation harness comparing prompt and workflow variations",
      "Capstone applied AI web prototype with transparent error handling",
    ],
    certificateEligibility:
      "Available to participants who complete all practical labs, submit their capstone project, and receive administrator verification.",
    featuredOnHome: true,
  },
  {
    id: "DSC001",
    slug: "data-science-internship",
    name: "Data Science Internship",
    duration: "8 Weeks",
    level: "Intermediate",
    shortDescription:
      "Practice data cleaning, exploratory analysis, statistical reasoning, and clear visual storytelling using Python.",
    overview:
      "This sample program emphasizes turning raw datasets into clear, reproducible analytical insights. Learners work through data wrangling, exploratory analysis, feature thinking, and clear visual communication.",
    learningObjectives: [
      "Clean, validate, and transform messy tabular datasets in Python",
      "Conduct exploratory data analysis and summarize trends accurately",
      "Create clear, readable visualizations tailored to technical and business audiences",
      "Build reproducible analytical notebooks and summary reports",
    ],
    skillsCovered: [
      "Data Wrangling",
      "Exploratory Analysis",
      "Statistical Thinking",
      "Data Visualization",
      "SQL Queries",
      "Reproducible Reporting",
    ],
    technologies: ["Python", "PostgreSQL", "SQL", "Jupyter", "Git"],
    eligibility: [
      "Basic Python familiarity and comfort with foundational mathematics/statistics",
      "Analytical mindset and attention to data accuracy",
    ],
    projectsAndAssignments: [
      "Dataset cleaning and quality audit report on multi-table records",
      "Exploratory analysis notebook with clear visual findings",
      "Capstone end-to-end analytical case study and executive summary",
    ],
    certificateEligibility:
      "Provided after all analytical milestones and the capstone report are reviewed and approved by the administrator.",
    featuredOnHome: false,
  },
  {
    id: "UXD001",
    slug: "ui-ux-design-internship",
    name: "UI/UX Design Internship",
    duration: "6 Weeks",
    level: "Beginner to Intermediate",
    shortDescription:
      "Learn user-centered product design, wireframing, design systems, accessibility, and developer-ready UI handoff.",
    overview:
      "This sample program develops practical product design habits. Participants practice mapping real user journeys, building cohesive design tokens, checking accessibility standards, and preparing clean engineering handoffs.",
    learningObjectives: [
      "Map clear user flows and information architecture for web and mobile products",
      "Design reusable UI components with consistent spacing, typography, and hierarchy",
      "Evaluate color contrast, keyboard navigation, and responsive breakpoints",
      "Collaborate effectively with developers using structured design specifications",
    ],
    skillsCovered: [
      "User Flow Mapping",
      "Wireframing & Prototyping",
      "Design Systems",
      "Typography & Color",
      "Accessibility (WCAG)",
      "Design-to-Code Handoff",
    ],
    technologies: ["Design Systems", "Wireframing", "Prototyping", "Tailwind CSS Concepts", "Accessibility"],
    eligibility: [
      "Interest in digital product design, visual clarity, and user experience",
      "No prior professional design experience required",
    ],
    projectsAndAssignments: [
      "User journey map and low-fidelity wireframe suite for a digital service",
      "Reusable component and token specification sheet",
      "Capstone interactive interface prototype with accessibility review notes",
    ],
    certificateEligibility:
      "Awarded upon completion of design reviews, capstone prototype submission, and administrator approval.",
    featuredOnHome: false,
  },
];

export const HOME_INTERNSHIPS = INTERNSHIP_PROGRAMS.filter((p) => p.featuredOnHome);
