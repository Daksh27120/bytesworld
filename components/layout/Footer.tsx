import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BytesWorldLogo } from "@/components/brand/BytesWorldLogo";
import { GitHubIcon, LinkedInIcon, XSocialIcon } from "@/components/brand/SocialIcons";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Student Portal Login" },
];

const SERVICE_LINKS = [
  { href: "/services/software-development", label: "Software Development" },
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/mobile-application-development", label: "Mobile App Development" },
  { href: "/services/artificial-intelligence", label: "Artificial Intelligence" },
  { href: "/services/cloud-computing-devops", label: "Cloud & DevOps" },
  { href: "/services/ui-ux-design", label: "UI/UX Design" },
];

const INTERNSHIP_LINKS = [
  { href: "/internships/web-development-internship", label: "Web Development" },
  { href: "/internships/full-stack-development-internship", label: "Full Stack Development" },
  { href: "/internships/python-programming-internship", label: "Python Programming" },
  { href: "/internships/artificial-intelligence-internship", label: "Artificial Intelligence" },
  { href: "/internships", label: "View All Programs" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080D1B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BytesWorldLogo variant="light" size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              BytesWorld is a modern technology company dedicated to engineering reliable
              software products, intelligent digital systems, and practical learning
              pathways for emerging developers.
            </p>
            <p className="text-xs font-medium tracking-wide text-blue-400">
              Innovating Technology. Empowering Tomorrow.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BytesWorld on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111B35] text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BytesWorld on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111B35] text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BytesWorld on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111B35] text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                <XSocialIcon className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                aria-label="Contact BytesWorld"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111B35] text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Internships
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INTERNSHIP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 BytesWorld. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/verify/BW-CERT-SAMPLE" className="hover:text-white transition">
              Certificate Verification
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Contact & Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
