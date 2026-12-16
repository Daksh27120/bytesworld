import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { SERVICES } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.homeSummary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#080D1B] py-16 text-white sm:py-20">
        <div className="bg-bw-grid absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-white shadow-lg">
              <ServiceIcon icon={service.icon} className="h-7 w-7" />
            </div>
            <div>
              <Badge variant="blue">BytesWorld Service</Badge>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            {service.description}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Key Capabilities</h2>
              <ul className="mt-4 space-y-3">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Deliverables</h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="p-6 border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#111B35] p-8 text-white">
            <div>
              <h2 className="text-xl font-bold">Interested in {service.title}?</h2>
              <p className="mt-1 text-sm text-slate-300">
                Discuss your requirements and project timeline with BytesWorld.
              </p>
            </div>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Inquiry: ${service.title}`)}`}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
