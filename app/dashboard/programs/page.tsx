import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Calendar, Clock, ArrowRight, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAuthenticatedStudent } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "My Programs",
};

async function MyProgramsContent() {
  const student = await getAuthenticatedStudent();
  if (!student) {
    redirect("/login?redirect=/dashboard/programs");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Programs</h1>
          <p className="mt-1 text-sm text-slate-600">
            Internship programs assigned to your student record ({student.id}).
          </p>
        </div>
        <Link
          href="/internships"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Explore Available Tracks
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {student.programs.length === 0 ? (
        <Card className="p-8 text-center border-slate-200">
          <p className="text-sm text-slate-600">
            You do not have any internship programs assigned yet.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {student.programs.map((program) => (
            <Card key={`${program.id}-${program.startDate}`} className="p-6 border-slate-200">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-slate-500">
                    Program Code: {program.id}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {program.name}
                  </h2>
                </div>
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

              <div className="mt-4 flex flex-wrap gap-6 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  Duration: <strong className="text-slate-900">{program.duration}</strong>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-purple-600" aria-hidden="true" />
                  Start: <strong className="text-slate-900">{program.startDate}</strong>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  End: <strong className="text-slate-900">{program.endDate}</strong>
                </span>
              </div>

              {program.progress && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Progress: </span>
                  {program.progress}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
        <p>
          Enrollment status and program progress are verified and updated directly by
          the BytesWorld administrator. Students cannot modify enrollment records from
          the portal.
        </p>
      </div>
    </div>
  );
}

export default function DashboardProgramsPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200" />}>
      <MyProgramsContent />
    </Suspense>
  );
}
