import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Wrench,
  Cpu,
  FolderGit2,
  Award,
  Lightbulb,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";
import { HeroVisual } from "@/components/home/HeroVisual";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { HOME_SERVICES } from "@/data/services";
import { TECHNOLOGIES } from "@/data/technologies";
import { PROJECTS } from "@/data/projects";
import { HOME_INTERNSHIPS } from "@/data/programs";

const WHY_CHOOSE_ITEMS = [
  {
    title: "Practical Learning",
    description:
      "Every training track centers on real engineering workflows, code reviews, and hands-on building rather than passive theory.",
    icon: Wrench,
  },
  {
    title: "Modern Technology",
    description:
      "We work with current, industry-adopted frameworks across TypeScript, Next.js, Python, Java, cloud containers, and applied AI.",
    icon: Cpu,
  },
  {
    title: "Project-Oriented Development",
    description:
      "Both client engagements and internship tracks follow milestone-driven engineering with clear architecture and reviewable outputs.",
    icon: FolderGit2,
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Learners practice version control, clean component design, API architecture, testing, and deployment habits used in modern teams.",
    icon: Award,
  },
  {
    title: "Innovation-Focused Approach",
    description:
      "We combine disciplined software fundamentals with thoughtful exploration of emerging technologies to solve practical problems.",
    icon: Lightbulb,
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#080D1B] text-white">
        <div className="bg-bw-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6]/20 via-[#8B5CF6]/15 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 space-y-7">
              <Badge variant="blue" className="px-3.5 py-1.5 text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Innovating Technology. Empowering Tomorrow.
              </Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Building Digital Experiences That Move Businesses Forward.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From modern software applications to intelligent digital solutions,
                BytesWorld transforms ideas into technology that creates impact.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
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

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: ABOUT BYTESWORLD */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7 space-y-5">
              <Badge variant="neutral" className="text-blue-700 bg-blue-50 border-blue-200">
                About BytesWorld
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Technology With Purpose. Innovation Without Limits.
              </h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                BytesWorld is a technology-driven organization focused on engineering
                dependable software solutions while empowering aspiring developers with
                hands-on, practical experience. We bridge modern software craftsmanship
                with structured mentorship so ideas become maintainable digital products.
              </p>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Purpose-Built Digital Solutions
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Clean engineering tailored for web, mobile, cloud, and AI workflows.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Practical Developer Education
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Structured internship tracks focused on real projects and verified growth.
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
                >
                  Learn more about BytesWorld
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#080D1B] to-[#111B35] p-8 text-white shadow-xl">
                <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                  Our Dual Commitment
                </p>
                <div className="mt-6 space-y-6">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <h3 className="text-lg font-semibold text-white">
                      Build Reliable Software
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Architect clear, secure, and scalable applications designed to support
                      evolving business needs.
                    </p>
                  </div>
                  <div className="border-l-2 border-purple-500 pl-4">
                    <h3 className="text-lg font-semibold text-white">
                      Cultivate Engineering Talent
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Guide emerging technologists through practical assignments, clean code
                      habits, and verifiable milestones.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT WE DO */}
      <section className="bg-slate-50 py-20 sm:py-24 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <Badge variant="neutral" className="bg-white text-slate-700">
              What We Do
            </Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Core Engineering &amp; Digital Capabilities
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Focused technology services spanning custom software, web platforms,
              mobile apps, applied AI, cloud operations, and product design.
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.05}>
                <Card className="group flex h-full flex-col justify-between p-6 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/15 text-blue-600 transition group-hover:from-[#3B82F6] group-hover:to-[#8B5CF6] group-hover:text-white">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.homeSummary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition group-hover:gap-2.5 hover:text-blue-700"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TECHNOLOGIES */}
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white sm:py-24">
        <div className="bg-bw-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto">
            <Badge variant="purple">Technology Stack</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built With Modern, Proven Technologies
            </h2>
            <p className="mt-3 text-base text-slate-300">
              We standardize on reliable tools across frontend, backend, data,
              version control, and cloud infrastructure.
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECHNOLOGIES.map((tech, index) => (
              <FadeIn key={tech.name} delay={index * 0.03}>
                <div className="group rounded-xl border border-white/10 bg-[#111B35]/85 p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#162244]">
                  <div
                    className={`mx-auto mb-3 h-2 w-10 rounded-full bg-gradient-to-r ${tech.accent}`}
                    aria-hidden="true"
                  />
                  <p className="font-semibold text-white text-sm">{tech.name}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{tech.category}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PROJECTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="neutral" className="bg-purple-50 text-purple-700 border-purple-200">
                Illustrative Showcase
              </Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Featured Demonstration Projects
              </h2>
              <p className="mt-3 text-base text-slate-600">
                The examples below are clearly labeled demonstration projects illustrating
                our engineering architecture until live client case studies are added.
              </p>
            </div>
            <Link
              href="/projects"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <FadeIn key={project.slug} delay={index * 0.05}>
                <Card className="group overflow-hidden border-slate-200 hover:border-blue-300 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#080D1B]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <Badge variant="dark" className="bg-[#080D1B]/85 backdrop-blur">
                        {project.category}
                      </Badge>
                      <Badge variant="blue" className="bg-[#080D1B]/85 backdrop-blur">
                        Demo Project
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERNSHIP PROGRAMS */}
      <section className="relative bg-[#111B35] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Badge variant="blue">Practical Learning Tracks</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Internship Programs Built Around Real Engineering
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Configurable sample internship tracks designed to help learners build
                projects, practice modern workflows, and earn verified completion records.
              </p>
            </div>
            <Link
              href="/internships"
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              View All Internships
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOME_INTERNSHIPS.map((program, index) => (
              <FadeIn key={program.slug} delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#080D1B]/90 p-6 transition hover:-translate-y-1 hover:border-blue-500/40">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-blue-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {program.duration}
                      </span>
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                        Sample Program
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {program.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {program.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <Link
                      href={`/internships/${program.slug}`}
                      className={buttonVariants({
                        variant: "secondary",
                        size: "sm",
                        className: "w-full",
                      })}
                    >
                      Explore Program
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <Badge variant="neutral" className="bg-white">
              Why Choose BytesWorld
            </Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Grounded in Engineering Craft &amp; Practical Growth
            </h2>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={index * 0.05}>
                  <Card className="h-full p-6 border-slate-200">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="relative overflow-hidden bg-[#080D1B] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3B82F6]/20 via-[#8B5CF6]/15 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Build Something Great?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              Connect with BytesWorld to discuss a software engagement or explore our
              practical internship tracks.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/internships"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Explore Internships
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
