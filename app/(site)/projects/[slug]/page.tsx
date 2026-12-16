import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-16 text-white sm:py-20">
        <div className="bg-bw-grid absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="purple">{project.category}</Badge>
            {project.isDemo && <Badge variant="blue">Illustrative Demonstration Project</Badge>}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            {project.fullDescription}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#080D1B] shadow-lg">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={800}
              height={500}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>
              This entry is an illustrative demonstration project created to showcase
              system architecture and interface standards. It can be replaced with live
              company case studies in <code className="font-mono text-xs">data/projects.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Key Highlights</h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Architecture Notes</h2>
              <ul className="mt-4 space-y-3">
                {project.architectureNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="p-6 border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">Technologies Demonstrated</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#111B35] p-8 text-white">
            <div>
              <h2 className="text-xl font-bold">Interested in building a similar solution?</h2>
              <p className="mt-1 text-sm text-slate-300">
                Talk to BytesWorld about your software goals.
              </p>
            </div>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${project.title}`)}`}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
