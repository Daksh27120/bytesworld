export interface TechnologyItem {
  name: string;
  category: string;
  accent: string;
}

export const TECHNOLOGIES: TechnologyItem[] = [
  { name: "Next.js", category: "Full-Stack Framework", accent: "from-slate-200 to-slate-400" },
  { name: "React", category: "UI Library", accent: "from-sky-400 to-blue-500" },
  { name: "JavaScript", category: "Web Language", accent: "from-amber-300 to-yellow-500" },
  { name: "TypeScript", category: "Typed Language", accent: "from-blue-400 to-indigo-500" },
  { name: "Python", category: "AI & Backend", accent: "from-blue-400 to-emerald-400" },
  { name: "Java", category: "Enterprise Systems", accent: "from-orange-400 to-rose-500" },
  { name: "Node.js", category: "Runtime Environment", accent: "from-emerald-400 to-green-600" },
  { name: "PostgreSQL", category: "Relational Database", accent: "from-sky-400 to-blue-600" },
  { name: "Docker", category: "Containerization", accent: "from-cyan-400 to-blue-500" },
  { name: "Git", category: "Version Control", accent: "from-orange-400 to-red-500" },
  { name: "GitHub", category: "Collaboration & CI", accent: "from-slate-300 to-purple-400" },
  { name: "AWS", category: "Cloud Infrastructure", accent: "from-amber-400 to-orange-500" },
];
