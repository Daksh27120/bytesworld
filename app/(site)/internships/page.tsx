import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";
import { INTERNSHIP_PROGRAMS } from "@/data/programs";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Explore BytesWorld's configurable sample internship programs across Web Development, Full Stack, Python, Java, Artificial Intelligence, Data Science, and UI/UX Design.",
};

export default function InternshipsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-5">
            <Badge variant="blue">Practical Technology Education</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              BytesWorld Internship Programs
            </h1>
            <p className="text-lg leading-relaxed text-slate-300">
              Hands-on, project-oriented learning tracks designed to help aspiring
              developers build practical engineering experience across modern stacks.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>
              <strong>Configurable Sample Programs:</strong> The tracks listed below are
              sample program templates defined in{" "}
              <code className="font-mono text-xs">data/programs.ts</code> and can be
              tailored by the administrator for active cohorts. BytesWorld focuses on
              practical project skill-building and does not advertise placement guarantees
              or external accreditations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INTERNSHIP_PROGRAMS.map((program, index) => (
              <FadeIn key={program.slug} delay={index * 0.04}>
                <Card className="flex h-full flex-col justify-between border-slate-200 p-6 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {program.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        {program.level}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-slate-900">
                      {program.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {program.shortDescription}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Skills Covered
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {program.skillsCovered.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={`/internships/${program.slug}`}
                      className={buttonVariants({
                        variant: "primary",
                        size: "md",
                        className: "w-full",
                      })}
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
