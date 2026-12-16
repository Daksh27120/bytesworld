import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ArrowRight,
  Download,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAuthenticatedStudent } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Overview",
};

async function DashboardOverviewContent() {
  const student = await getAuthenticatedStudent();
  if (!student) {
    redirect("/login?redirect=/dashboard");
  }

  const totalPrograms = student.programs.length;
  const activePrograms = student.programs.filter(
    (p) => p.status === "In Progress"
  ).length;
  const completedPrograms = student.programs.filter(
    (p) => p.status === "Completed"
  ).length;
  const validCertificates = student.certificates.filter(
    (c) => c.status === "valid"
  ).length;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-[#080D1B] to-[#111B35] p-6 sm:p-8 text-white shadow-lg">
        <Badge variant="blue">Student Overview</Badge>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
          Welcome back, {student.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Review your active internship enrollments, track milestone progress, and
          download administrator-approved completion certificates.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5 border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Programs
            </span>
            <BookOpen className="h-5 w-5 text-blue-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{totalPrograms}</p>
        </Card>

        <Card className="p-5 border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Programs
            </span>
            <Clock className="h-5 w-5 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{activePrograms}</p>
        </Card>

        <Card className="p-5 border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Completed
            </span>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{completedPrograms}</p>
        </Card>

        <Card className="p-5 border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Certificates Earned
            </span>
            <Award className="h-5 w-5 text-purple-600" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{validCertificates}</p>
        </Card>
      </div>

      {/* Recent Programs & Certificates */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Enrolled Programs</h2>
            <Link
              href="/dashboard/programs"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {student.programs.length === 0 ? (
              <p className="text-sm text-slate-500">No programs assigned yet.</p>
            ) : (
              student.programs.map((program) => (
                <div
                  key={`${program.id}-${program.startDate}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 text-sm">{program.name}</h3>
                    <Badge
                      variant={
                        program.status === "Completed"
                          ? "success"
                          : program.status === "In Progress"
                          ? "blue"
                          : "neutral"
                      }
                    >
                      {program.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {program.duration} • {program.startDate} to {program.endDate}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">My Certificates</h2>
            <Link
              href="/dashboard/certificates"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {student.certificates.length === 0 ? (
              <p className="text-sm text-slate-500">
                No certificates issued yet. Approved certificates appear here upon
                program completion.
              </p>
            ) : (
              student.certificates.map((cert) => (
                <div
                  key={cert.certificateId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-slate-900 text-sm">
                        {cert.programName}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {cert.certificateId} • Issued {cert.issueDate}
                      </p>
                    </div>
                    <Badge variant={cert.status === "valid" ? "success" : "danger"}>
                      {cert.status === "valid" ? "Valid" : "Revoked"}
                    </Badge>
                  </div>
                  {cert.status === "valid" && (
                    <a
                      href={`/api/certificates/${encodeURIComponent(cert.certificateId)}`}
                      className={buttonVariants({ variant: "primary", size: "sm" })}
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download PDF
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardOverviewPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200" />}>
      <DashboardOverviewContent />
    </Suspense>
  );
}
