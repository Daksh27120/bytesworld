import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  FolderCode,
  GraduationCap,
  Info,
  Target,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { INTERNSHIP_PROGRAMS } from "@/data/programs";
import { InternshipApplySection } from "@/components/internships/InternshipApplySection";

export function generateStaticParams() {
  return INTERNSHIP_PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = INTERNSHIP_PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Internship Not Found" };

  return {
    title: program.name,
    description: program.shortDescription,
  };
}

export default async function InternshipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = INTERNSHIP_PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-16 text-white sm:py-20">
        <div className="bg-bw-grid absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/internships"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Internship Programs
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Badge variant="blue">Sample Program • {program.id}</Badge>
            <Badge variant="dark">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {program.duration}
            </Badge>
            <Badge variant="purple">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              {program.level}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {program.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            {program.overview}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>
              <strong>Configurable Program Outline:</strong> This is a sample internship
              curriculum designed for practical project learning. Enrollment is managed
              by the administrator, and program completion certificates are issued solely
              upon verified work completion.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="p-6 border-slate-200">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Target className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <h2 className="text-lg font-bold">Learning Objectives</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {program.learningObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border-slate-200">
              <div className="flex items-center gap-2.5 text-slate-900">
                <UserCheck className="h-5 w-5 text-purple-600" aria-hidden="true" />
                <h2 className="text-lg font-bold">Eligibility</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {program.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 border border-slate-200">
                <strong className="text-slate-900">Duration:</strong> {program.duration} •{" "}
                <strong className="text-slate-900">Level:</strong> {program.level}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Skills You Will Gain</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {program.skillsCovered.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Technologies Covered</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {program.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-6 border-slate-200">
            <div className="flex items-center gap-2.5 text-slate-900">
              <FolderCode className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <h2 className="text-lg font-bold">Projects &amp; Practical Assignments</h2>
            </div>
            <ul className="mt-4 space-y-3">
              {program.projectsAndAssignments.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 border-slate-200">
            <div className="flex items-center gap-2.5 text-slate-900">
              <Award className="h-5 w-5 text-purple-600" aria-hidden="true" />
              <h2 className="text-lg font-bold">Certificate Eligibility</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {program.certificateEligibility}
            </p>
          </Card>

          <Suspense
            fallback={
              <div className="h-36 animate-pulse rounded-2xl bg-[#080D1B]/90" />
            }
          >
            <InternshipApplySection program={program} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
