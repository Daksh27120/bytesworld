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
                      <p className="font-semibold text-slate-900">Email</p>
                      <p className="text-slate-600 font-mono text-xs mt-0.5">
                        bytesworld.contact@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Phone</p>
                      <p className="text-slate-600 font-mono text-xs mt-0.5">
                        +1 (212) 945-8142
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Office Location</p>
                      <p className="text-slate-600 text-xs mt-0.5">
                        26050 Equity Dr
                        Ste E
                        Daphne, AL 36526
                        United States
                      </p>
                    </div>
                  </div>
                </div>
              </Card>


            </div>
          </div>
        </div>
      </section>
    </>
  );
}
