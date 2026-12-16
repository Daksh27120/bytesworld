import React, { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthenticatedStudent } from "@/lib/auth/session";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: {
    default: "Student Dashboard",
    template: "%s | Student Portal | BytesWorld",
  },
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedDashboardContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const student = await getAuthenticatedStudent();
  if (!student) {
    redirect("/login?redirect=/dashboard");
  }

  return (
    <DashboardShell studentName={student.name} studentId={student.id}>
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080D1B] text-white">
          <p className="text-sm text-slate-300">Verifying student session...</p>
        </div>
      }
    >
      <ProtectedDashboardContainer>{children}</ProtectedDashboardContainer>
    </Suspense>
  );
}
