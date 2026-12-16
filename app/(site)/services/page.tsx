import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore BytesWorld's technology services: Web Development, Full Stack Development, Mobile App Development, AI and Machine Learning, Cloud Computing and DevOps, UI/UX Design, and Software Consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-5">
            <Badge variant="blue">Our Services</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              End-to-End Technology &amp; Software Engineering Services
            </h1>
            <p className="text-lg leading-relaxed text-slate-300">
              From modern web platforms and full-stack applications to applied AI,
              cloud infrastructure, UI/UX design, and technical consulting, BytesWorld
              builds technology tailored for clarity and resilience.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.03}>
              <Card
                id={service.slug}
                className="scroll-mt-24 overflow-hidden border-slate-200 p-6 sm:p-8 hover:border-blue-300 hover:shadow-md"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-white shadow-sm">
                        <ServiceIcon icon={service.icon} />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Technologies &amp; Focus Areas
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
                      >
                        View Service Details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                        Key Capabilities
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-600">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                        Typical Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2.5 text-sm text-slate-600">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-purple-600"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-[#080D1B] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Have a project or architecture challenge in mind?
            </h2>
            <p className="mt-2 text-slate-300">
              Reach out to discuss how BytesWorld can support your technical goals.
            </p>
          </div>
          <Link
            href="/contact"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
