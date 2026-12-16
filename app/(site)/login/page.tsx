import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/components/auth/LoginForm";
import { getAuthenticatedStudent, sanitizeRedirectPath } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Student Portal Login",
  description:
    "Sign in to the private BytesWorld Student Portal to view enrolled internship programs and download verified certificates.",
  robots: {
    index: false,
    follow: false,
  },
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const params = await searchParams;
  const safeRedirect = sanitizeRedirectPath(params.redirect);
  const existingStudent = await getAuthenticatedStudent();

  if (existingStudent) {
    redirect(safeRedirect);
  }

  return (
    <Card className="w-full max-w-md border-slate-200 p-7 sm:p-8 shadow-xl">
      <div className="space-y-2 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#080D1B] text-blue-400">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Student Portal Login</h1>
        <p className="text-sm text-slate-600">
          Sign in with the credentials issued by the BytesWorld administrator.
        </p>
      </div>

      <div className="mt-6">
        <LoginForm redirectTo={safeRedirect} />
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <div>
            <p className="font-semibold text-slate-800">Private Invitation-Only Portal</p>
            <p className="mt-1">
              Public self-registration is disabled. Student accounts are provisioned
              directly by the administrator. Need portal access?{" "}
              <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
                Contact BytesWorld
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  return (
    <section className="relative flex min-h-[calc(100vh-12rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-[#080D1B] via-[#111B35] to-slate-100 px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-bw-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-4">
        <Badge variant="blue">Private Student Access</Badge>
        <Suspense
          fallback={
            <Card className="w-full max-w-md p-8">
              <div className="h-80 animate-pulse rounded-xl bg-slate-100" />
            </Card>
          }
        >
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
