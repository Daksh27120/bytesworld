import React, { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck, User, Mail, Hash, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAuthenticatedStudent } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "My Profile",
};

async function MyProfileContent() {
  const student = await getAuthenticatedStudent();
  if (!student) {
    redirect("/login?redirect=/dashboard/profile");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified student portal identity and enrolled tracks.
        </p>
      </div>

      <Card className="p-6 sm:p-8 border-slate-200">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <User className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Student Name
              </p>
              <p className="mt-1 text-base font-bold text-slate-900">{student.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Registered Email
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-slate-900">
                {student.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Hash className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Student ID
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                {student.id}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Account Role
              </p>
              <p className="mt-1 text-sm font-semibold capitalize text-slate-900">
                {student.role}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <div className="flex items-center gap-2 text-slate-900">
            <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h2 className="text-base font-bold">Enrolled Programs</h2>
          </div>
          <div className="mt-4 space-y-2.5">
            {student.programs.length === 0 ? (
              <p className="text-sm text-slate-500">No enrolled programs on record.</p>
            ) : (
              student.programs.map((program) => (
                <div
                  key={`${program.id}-${program.startDate}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                >
                  <div>
                    <span className="font-semibold text-slate-900">{program.name}</span>
                    <span className="ml-2 font-mono text-xs text-slate-500">
                      ({program.id})
                    </span>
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
              ))
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function DashboardProfilePage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200" />}>
      <MyProfileContent />
    </Suspense>
  );
}
