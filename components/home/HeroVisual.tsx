"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, ShieldCheck, Layers, Terminal, GitBranch, Sparkles } from "lucide-react";

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Subtle ambient glows */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full bg-[#3B82F6]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-8 h-64 w-64 rounded-full bg-[#8B5CF6]/20 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl border border-white/15 bg-[#111B35]/90 p-5 sm:p-6 shadow-2xl backdrop-blur-xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs text-slate-400">
              bytesworld-platform.ts
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            Architecture Ready
          </span>
        </div>

        {/* Code snippet block */}
        <div className="mt-4 rounded-xl border border-white/10 bg-[#080D1B]/95 p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300">
          <div>
            <span className="text-purple-400">export const</span>{" "}
            <span className="text-blue-300">bytesWorldStack</span>{" "}
            <span className="text-slate-400">=</span>{" "}
            <span className="text-slate-400">{"{"}</span>
          </div>
          <div className="pl-4">
            <span className="text-slate-400">engineering:</span>{" "}
            <span className="text-emerald-300">&quot;Full-Stack &amp; Cloud&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">intelligence:</span>{" "}
            <span className="text-emerald-300">&quot;Applied AI Systems&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">education:</span>{" "}
            <span className="text-emerald-300">&quot;Practical Internships&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">principles:</span>{" "}
            <span className="text-slate-400">[</span>
            <span className="text-amber-300">&quot;Security&quot;</span>,{" "}
            <span className="text-amber-300">&quot;Clarity&quot;</span>,{" "}
            <span className="text-amber-300">&quot;Impact&quot;</span>
            <span className="text-slate-400">]</span>
          </div>
          <div>
            <span className="text-slate-400">{"}"}</span>;
          </div>
        </div>

        {/* Connected architecture cards */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-3.5 transition hover:border-blue-500/40">
            <div className="flex items-center gap-2 text-blue-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold text-white">Digital Products</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Web, mobile, and scalable cloud platforms.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-3.5 transition hover:border-purple-500/40">
            <div className="flex items-center gap-2 text-purple-400">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold text-white">Applied AI</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Intelligent automation built with guardrails.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-3.5 transition hover:border-blue-500/40">
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold text-white">Secure Portals</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Verified credentials and private student access.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-3.5 transition hover:border-purple-500/40">
            <div className="flex items-center gap-2 text-amber-400">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold text-white">Practical Tracks</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Project-oriented mentorship and code craft.
            </p>
          </div>
        </div>

        {/* Bottom status strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-gradient-to-r from-[#3B82F6]/15 to-[#8B5CF6]/15 px-4 py-2.5 text-xs text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            Next.js App Router • TypeScript
          </span>
          <span className="inline-flex items-center gap-1 text-purple-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Modern IT Solutions
          </span>
        </div>
      </motion.div>
    </div>
  );
}
