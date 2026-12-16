import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/FadeIn";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore BytesWorld's illustrative demonstration projects across cloud telemetry, applied AI workspaces, enterprise web portals, and practical learning platforms.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-5">
            <Badge variant="purple">Portfolio Showcase</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Architecture &amp; Demonstration Projects
            </h1>
            <p className="text-lg leading-relaxed text-slate-300">
              Explore illustrative examples of how BytesWorld designs scalable web
              portals, cloud interfaces, and intelligent software systems.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>
              <strong>Illustrative Demonstration Notice:</strong> The projects below are
              clearly labeled example showcases demonstrating BytesWorld&apos;s design and
              engineering standards until real client case studies are published.
            </p>
          </div>

          <ProjectsFilterGrid projects={PROJECTS} />
        </div>
      </section>
    </>
  );
}
