import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { GitHubIcon, LinkedInIcon, XSocialIcon } from "@/components/brand/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact BytesWorld for software engineering inquiries, consulting, or internship portal support.",
};

async function ContactFormContainer({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const params = await searchParams;
  return <ContactForm initialSubject={params.subject || ""} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-5">
            <Badge variant="blue">Contact BytesWorld</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let&apos;s Discuss Your Next Digital Initiative
            </h1>
            <p className="text-lg leading-relaxed text-slate-300">
              Whether you are exploring a software engagement or have questions about our
              internship tracks and student portal, we are glad to connect.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8 border-slate-200">
                <h2 className="text-2xl font-bold text-slate-900">Send a Message</h2>
                <p className="mt-2 text-sm text-slate-600">
                  All fields are validated before submission.
                </p>

                <div className="mt-6">
                  <Suspense fallback={<div className="h-72 animate-pulse rounded-xl bg-slate-100" />}>
                    <ContactFormContainer searchParams={searchParams} />
                  </Suspense>
                </div>

                <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-800">
                        Configurable Delivery Architecture
                      </p>
                      <p className="mt-1">
                        Because BytesWorld uses a lightweight architecture without an external
                        database, form submissions require configuring{" "}
                        <code className="font-mono text-slate-800">CONTACT_WEBHOOK_URL</code>{" "}
                        or connecting an email provider (such as Resend, SendGrid, or an SMTP
                        relay) in <code className="font-mono text-slate-800">app/api/contact/route.ts</code>.
                        Until configured, submissions will honestly notify you that delivery
                        is not active rather than showing a false confirmation.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6 sm:p-8 border-slate-200">
                <h2 className="text-xl font-bold text-slate-900">Contact Channels</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Replace the placeholder details below with your official company contact
                  information before launch.
                </p>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Email (Placeholder)</p>
                      <p className="text-slate-600 font-mono text-xs mt-0.5">
                        contact@bytesworld.example
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Phone (Placeholder)</p>
                      <p className="text-slate-600 font-mono text-xs mt-0.5">
                        +1 (000) 000-0000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Office Location (Placeholder)</p>
                      <p className="text-slate-600 text-xs mt-0.5">
                        Configure your office city and address here
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 sm:p-8 bg-[#080D1B] text-white border-white/10">
                <h2 className="text-lg font-bold text-white">Connect Online</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Follow BytesWorld engineering updates and announcements.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BytesWorld GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#111B35] text-slate-200 transition hover:border-blue-500 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BytesWorld LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#111B35] text-slate-200 transition hover:border-blue-500 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="BytesWorld X"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#111B35] text-slate-200 transition hover:border-blue-500 hover:text-white"
                  >
                    <XSocialIcon className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
