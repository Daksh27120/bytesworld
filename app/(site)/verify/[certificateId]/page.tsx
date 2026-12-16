import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldAlert,
  SearchX,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { VerifyLookupForm } from "@/components/certificates/VerifyLookupForm";
import { findCertificateVerification } from "@/lib/students/repository";

export const metadata: Metadata = {
  title: "Certificate Verification",
  description:
    "Verify the authenticity and status of a BytesWorld Certificate of Completion using its unique certificate ID.",
};

async function VerificationResult({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;
  const decodedId = decodeURIComponent(certificateId);
  const record = await findCertificateVerification(decodedId);

  if (!record) {
    return (
      <Card className="border-slate-200 p-7 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>
        <Badge variant="neutral">Record Not Found</Badge>
        <h2 className="text-2xl font-bold text-slate-900">
          Certificate Not Recognized
        </h2>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600">
          No administrator-approved BytesWorld certificate matching ID{" "}
          <span className="font-mono font-semibold text-slate-900">{decodedId}</span>{" "}
          was found. Please check the identifier for typos or try another ID below.
        </p>
      </Card>
    );
  }

  const isValid = record.status === "valid";

  return (
    <Card
      className={
        isValid
          ? "border-emerald-200 p-7 sm:p-8 shadow-md"
          : "border-rose-200 p-7 sm:p-8 shadow-md"
      }
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3.5">
          <div
            className={
              isValid
                ? "flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"
                : "flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600"
            }
          >
            {isValid ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <div>
            <Badge variant={isValid ? "success" : "danger"}>
              {isValid ? "Valid Certificate" : "Revoked Certificate"}
            </Badge>
            <h2 className="mt-1.5 text-xl font-bold text-slate-900">
              {isValid
                ? "Authentic BytesWorld Credential"
                : "This Certificate Has Been Revoked"}
            </h2>
          </div>
        </div>

        <span className="font-mono text-xs font-semibold rounded-lg bg-slate-100 px-3 py-1.5 text-slate-800">
          {record.certificateId}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Recipient Name
          </dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {record.recipientDisplayName}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Credential Status
          </dt>
          <dd
            className={
              isValid
                ? "mt-1 font-semibold text-emerald-700"
                : "mt-1 font-semibold text-rose-700"
            }
          >
            {isValid ? "Active & Verified" : "Revoked by Administrator"}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Program
          </dt>
          <dd className="mt-1 font-medium text-slate-900">{record.programName}</dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Issue Date
          </dt>
          <dd className="mt-1 font-medium text-slate-900">{record.issueDate}</dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Completion Date
          </dt>
          <dd className="mt-1 font-medium text-slate-900">{record.completionDate}</dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Certificate Title
          </dt>
          <dd className="mt-1 font-medium text-slate-900">{record.certificateName}</dd>
        </div>
      </dl>

      <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
        For student privacy, only essential credential verification metadata is displayed
        on public verification pages.
      </p>
    </Card>
  );
}

export default function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-16 text-white sm:py-20">
        <div className="bg-bw-grid absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <ShieldCheck className="h-7 w-7 text-blue-400" aria-hidden="true" />
            <Badge variant="blue">Credential Verification</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Verify a BytesWorld Certificate
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Confirm whether a BytesWorld Certificate of Completion is currently valid
            or has been revoked.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Suspense
            fallback={<Card className="h-64 animate-pulse bg-white p-8" />}
          >
            <VerificationResult params={params} />
          </Suspense>

          <Card className="border-slate-200 p-6">
            <h2 className="text-sm font-bold text-slate-900">
              Look Up Another Certificate ID
            </h2>
            <div className="mt-3">
              <VerifyLookupForm />
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
