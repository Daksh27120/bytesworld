import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  BookOpenCheck,
  ArrowRight,
  ShieldCheck,
  Code2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BytesWorld's mission, vision, values, approach to innovation, and commitment to practical technology education.",
};

const VALUES = [
  {
    title: "Engineering Integrity",
    description:
      "We prioritize clean architecture, security by default, and honest communication over shortcuts.",
    icon: ShieldCheck,
  },
  {
    title: "Clarity & Craftsmanship",
    description:
      "Every interface and codebase should be understandable, maintainable, and purposeful.",
    icon: Code2,
  },
  {
    title: "Collaborative Growth",
    description:
      "Knowledge grows when shared. We support open technical feedback and structured mentorship.",
    icon: HeartHandshake,
  },
  {
    title: "Continuous Learning",
    description:
      "Technology evolves rapidly; we stay grounded in fundamentals while thoughtfully adopting modern tools.",
    icon: BookOpenCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl space-y-5">
            <Badge variant="blue">About BytesWorld</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Technology With Purpose. Innovation Without Limits.
            </h1>
            <p className="text-lg leading-relaxed text-slate-300">
              BytesWorld is a modern IT company dedicated to building dependable digital
              solutions, exploring emerging technologies, and equipping aspiring developers
              with practical, project-oriented experience.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* About introduction */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <FadeIn className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Who We Are
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                BytesWorld operates at the intersection of modern software engineering
                and practical technology education. We design and build web platforms,
                custom software, cloud workflows, and applied AI tools with a focus on
                reliability, security, and clean user experience.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Alongside delivering digital solutions, we believe emerging engineers
                learn best by working on structured, realistic software challenges. Our
                internship programs are crafted to help learners bridge the gap between
                classroom concepts and real-world engineering workflows.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Card className="p-6 border-slate-200 bg-slate-50/70">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To build thoughtful, well-engineered digital solutions that solve real
                  operational challenges while empowering learners to develop practical,
                  verifiable software skills.
                </p>
              </Card>

              <Card className="p-6 border-slate-200 bg-slate-50/70">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To foster an environment where clean engineering, emerging technologies,
                  and accessible hands-on learning reinforce each other to move businesses
                  and developers forward.
                </p>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-slate-50 py-20 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <Badge variant="neutral" className="bg-white">
              Our Values
            </Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Principles That Guide Our Work
            </h2>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, index) => {
              const Icon = val.icon;
              return (
                <FadeIn key={val.title} delay={index * 0.05}>
                  <Card className="h-full p-6 border-slate-200">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">{val.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Innovation & Practical Learning */}
      <section className="bg-[#080D1B] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <FadeIn className="rounded-2xl border border-white/10 bg-[#111B35] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Lightbulb className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">
                Our Approach to Innovation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Innovation at BytesWorld is pragmatic rather than ornamental. We evaluate
                emerging frameworks, cloud architectures, and AI capabilities against real
                reliability, maintainability, and security criteria—adopting new tools when
                they make software clearer, faster, and more resilient.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="rounded-2xl border border-white/10 bg-[#111B35] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">
                Our Commitment to Practical Learning
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                We believe technical confidence comes from building real systems—writing
                typed code, debugging edge cases, using Git workflows, and deploying
                functional projects. Our internship tracks emphasize practical assignments
                and transparent milestone completion.
              </p>
            </FadeIn>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/internships"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Explore Internships
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
