import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Award, Download, ExternalLink, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAuthenticatedStudent } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "My Certificates",
};

async function MyCertificatesContent() {
  const student = await getAuthenticatedStudent();
  if (!student) {
    redirect("/login?redirect=/dashboard/certificates");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Certificates</h1>
        <p className="mt-1 text-sm text-slate-600">
          Administrator-approved BytesWorld completion certificates issued to{" "}
          <strong>{student.name}</strong>.
        </p>
      </div>

      {student.certificates.length === 0 ? (
        <Card className="p-8 text-center border-slate-200 space-y-2">
          <Award className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            No Certificates Issued Yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Once you complete an internship program and the administrator approves your
            certificate record, it will appear here for PDF download.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {student.certificates.map((cert) => (
            <Card key={cert.certificateId} className="p-6 border-slate-200">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {cert.certificateId}
                    </span>
                    <Badge variant={cert.status === "valid" ? "success" : "danger"}>
                      {cert.status === "valid" ? "Valid" : "Revoked"}
                    </Badge>
                  </div>
                  <h2 className="pt-1 text-xl font-bold text-slate-900">
                    {cert.certificateName}
                  </h2>
                  <p className="text-sm text-slate-600">
                    Program: <strong className="text-slate-900">{cert.programName}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    Completion Date: {cert.completionDate} • Issue Date: {cert.issueDate}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/verify/${encodeURIComponent(cert.certificateId)}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Public Verification
                  </Link>

                  {cert.status === "valid" ? (
                    <a
                      href={`/api/certificates/${encodeURIComponent(cert.certificateId)}`}
                      className={buttonVariants({ variant: "primary", size: "sm" })}
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download Certificate
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 border border-rose-200">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      Download Disabled (Revoked)
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardCertificatesPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200" />}>
      <MyCertificatesContent />
    </Suspense>
  );
}
