"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils/cn";

export function ProjectsFilterGrid({ projects }: { projects: ProjectItem[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project category filter">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition cursor-pointer",
              selectedCategory === cat
                ? "bg-[#080D1B] text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filtered.map((project) => (
          <Card
            key={project.slug}
            className="group overflow-hidden border-slate-200 hover:border-blue-300 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#080D1B]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={800}
                height={500}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                <Badge variant="dark" className="bg-[#080D1B]/85 backdrop-blur">
                  {project.category}
                </Badge>
                {project.isDemo && (
                  <Badge variant="blue" className="bg-[#080D1B]/85 backdrop-blur">
                    Illustrative Demo
                  </Badge>
                )}
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-slate-900">{project.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {project.shortDescription}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
                >
                  View Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
