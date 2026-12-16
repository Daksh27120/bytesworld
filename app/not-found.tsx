import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { BytesWorldLogo } from "@/components/brand/BytesWorldLogo";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#080D1B] px-4 py-16 text-center text-white">
      <div className="mb-8">
        <Link href="/">
          <BytesWorldLogo variant="light" size="lg" />
        </Link>
      </div>

      <div className="max-w-lg rounded-2xl border border-white/10 bg-[#111B35] p-8 sm:p-10 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-sm font-semibold uppercase tracking-widest text-blue-400">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you are looking for may have moved or does not exist. Explore our
          services, internship tracks, or return to the BytesWorld homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "md" })}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/internships"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Explore Internships
          </Link>
        </div>
      </div>
    </div>
  );
}
