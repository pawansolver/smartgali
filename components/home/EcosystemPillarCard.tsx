"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DocumentedModule, PlatformPillar } from "@/data/modules";
import { getDocumentedModules, getPlatformPillars } from "@/data/i18n/modules";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface EcosystemPillarCardProps {
  pillar: PlatformPillar;
  modules: DocumentedModule[];
  pillarWord: string;
  inspectPillarLabel: string;
}

export function EcosystemPillarCard({
  pillar,
  modules,
  pillarWord,
  inspectPillarLabel,
}: EcosystemPillarCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-orange-200 hover:shadow-md hover:shadow-slate-900/5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold rounded-lg bg-[#0F172A] px-2.5 py-1 text-white">
            {pillarWord} {pillar.number}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {pillar.primaryAudience}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{pillar.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>

        <div className="mt-4 space-y-1.5">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="flex items-center gap-2 rounded-lg border border-slate-100 bg-[#F8FAFC] px-3 py-2 text-xs"
            >
              <span className="font-mono font-bold text-[var(--brand-orange)]">{mod.number}</span>
              <span className="font-medium text-[#0F172A]">{mod.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100">
        <Link
          href={pillar.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-orange)] hover:text-[#C2410C]"
        >
          {inspectPillarLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function PillarsSection() {
  const { locale } = useLanguage();
  const h = UI_STRINGS[locale].home;
  const pillars = getPlatformPillars(locale);
  const allModules = getDocumentedModules(locale);

  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={h.pillarsEyebrow}
          title={h.pillarsTitle}
          description={h.pillarsDesc}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <EcosystemPillarCard
              key={pillar.id}
              pillar={pillar}
              modules={allModules.filter((m) => m.pillarId === pillar.id)}
              pillarWord={h.pillarWord}
              inspectPillarLabel={h.inspectPillar}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors"
          >
            {h.exploreAll15Btn}
            <ArrowRight className="h-4 w-4 text-[var(--brand-orange)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
