import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getAuthenticatedStudent } from "@/lib/auth/session";
import type { InternshipProgram } from "@/data/programs";

export async function InternshipApplySection({
  program,
}: {
  program: InternshipProgram;
}) {
  const student = await getAuthenticatedStudent();

  if (!student) {
    return (
      <div className="rounded-2xl border border-blue-500/30 bg-[#080D1B] p-6 sm:p-8 text-white">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Portal Authentication Required
            </span>
            <h2 className="text-xl font-bold text-white">
              Apply for {program.name}
            </h2>
            <p className="max-w-xl text-sm text-slate-300">
              Sign in to the BytesWorld Student Portal to view application submission
              instructions and check your program enrollment status.
            </p>
          </div>
          <Link
            href={`/login?redirect=${encodeURIComponent(`/internships/${program.slug}`)}`}
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Apply Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const alreadyEnrolled = student.programs.find(
    (p) => p.id === program.id || p.name.toLowerCase() === program.name.toLowerCase()
  );

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#080D1B] p-6 sm:p-8 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Signed In as {student.name} ({student.id})
          </span>
          <h2 className="mt-1.5 text-xl font-bold text-white">
            {alreadyEnrolled
              ? `You Are Enrolled in ${program.name}`
              : `How to Submit Your Application for ${program.name}`}
          </h2>
        </div>
        <Link
          href="/dashboard/programs"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          View My Programs
        </Link>
      </div>

      {alreadyEnrolled ? (
        <p className="text-sm leading-relaxed text-slate-300">
          Your current enrollment status for this track is{" "}
          <strong className="text-white">{alreadyEnrolled.status}</strong> (
          {alreadyEnrolled.startDate} to {alreadyEnrolled.endDate}). Visit your{" "}
          <Link href="/dashboard/programs" className="text-blue-400 underline">
            Student Dashboard
          </Link>{" "}
          for milestone progress and details.
        </p>
      ) : (
        <div className="space-y-3 text-sm leading-relaxed text-slate-300">
          <p>
            Because BytesWorld manages student enrollments directly without automated
            self-enrollment, please contact the BytesWorld administrator to request
            enrollment in <strong className="text-white">{program.name}</strong> (
            <span className="font-mono text-xs text-blue-300">{program.id}</span>):
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-300">
            <li>
              Include your Student ID (<span className="font-mono text-white">{student.id}</span>)
              and registered email (<span className="font-mono text-white">{student.email}</span>).
            </li>
            <li>
              Mention the program code <span className="font-mono text-white">{program.id}</span>{" "}
              and your preferred cohort start window.
            </li>
            <li>
              Once approved, the administrator updates your portal record and the program
              will appear under <strong>My Programs</strong> in your dashboard.
            </li>
          </ol>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/contact?subject=${encodeURIComponent(
                `Internship Application: ${program.name} (${program.id}) - ${student.id}`
              )}`}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Administrator to Apply
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
