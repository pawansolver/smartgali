"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface SolutionHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlights: string[];
}

export function SolutionHero({
  eyebrow,
  title,
  subtitle,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref = "/platform",
  highlights,
}: SolutionHeroProps) {
  const { locale } = useLanguage();
  const s = UI_STRINGS[locale].solutionsShared;

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="bg-grid-slate pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
            {eyebrow}
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            {title}
          </h1>

          <p className="text-lg font-semibold text-[#2563EB] sm:text-xl">
            {subtitle}
          </p>

          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] transition-colors"
            >
              {primaryCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors"
            >
              {secondaryCtaLabel || s.exploreArchitecture}
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0F172A]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
