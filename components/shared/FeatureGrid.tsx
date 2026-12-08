"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ArrowRight, Layers } from "lucide-react";
import type { SolutionCapability } from "@/data/solutions";
import { UI_STRINGS } from "@/data/i18n/ui";
import {
  getBusinessCapabilities,
  getResidentCapabilities,
} from "@/data/i18n/solutions-residents-businesses";
import {
  getServicePartnerCapabilities,
  getSocietyCapabilities,
} from "@/data/i18n/solutions-providers-societies";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export type SolutionKey = "residents" | "businesses" | "servicePartners" | "societies";

interface FeatureGridProps {
  capabilities?: SolutionCapability[];
  solutionKey?: SolutionKey;
  sectionId?: string;
}

export function FeatureGrid({
  capabilities,
  solutionKey,
  sectionId,
}: FeatureGridProps) {
  const { locale } = useLanguage();
  const s = UI_STRINGS[locale].solutionsShared;

  const resolvedCapabilities = useMemo(() => {
    if (solutionKey === "residents") return getResidentCapabilities(locale);
    if (solutionKey === "businesses") return getBusinessCapabilities(locale);
    if (solutionKey === "servicePartners") return getServicePartnerCapabilities(locale);
    if (solutionKey === "societies") return getSocietyCapabilities(locale);
    return capabilities || [];
  }, [solutionKey, capabilities, locale]);

  const groups = useMemo(() => {
    const unique = Array.from(new Set(resolvedCapabilities.map((c) => c.group)));
    return [s.allGroup, ...unique];
  }, [resolvedCapabilities, s.allGroup]);

  const [selectedGroupIdx, setSelectedGroupIdx] = useState(0);
  const safeIdx = selectedGroupIdx < groups.length ? selectedGroupIdx : 0;
  const selectedGroup = groups[safeIdx];

  const filtered = useMemo(() => {
    if (safeIdx === 0) return resolvedCapabilities;
    return resolvedCapabilities.filter((item) => item.group === selectedGroup);
  }, [resolvedCapabilities, safeIdx, selectedGroup]);

  return (
    <div id={sectionId} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Capability category filter">
          {groups.map((group, idx) => {
            const active = safeIdx === idx;
            const count =
              idx === 0
                ? resolvedCapabilities.length
                : resolvedCapabilities.filter((c) => c.group === group).length;

            return (
              <button
                key={`${idx}-${group}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGroupIdx(idx)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors border",
                  active
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                <span>{group}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold",
                    active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Layers className="h-4 w-4 text-[#2563EB]" />
          {s.showingPrefix} {filtered.length} {s.ofWord} {resolvedCapabilities.length}{" "}
          {s.documentedCapabilities}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((cap) => (
          <article
            key={cap.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-200 hover:shadow-md hover:shadow-slate-900/5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  <span className="font-mono rounded-md bg-blue-50 px-2 py-0.5 border border-blue-100">
                    {cap.number}
                  </span>
                  {cap.group}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{cap.title}</h3>

              <div className="mt-4 space-y-2.5 text-sm">
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {s.problemLabel}
                  </span>
                  <p className="mt-0.5 text-slate-700 leading-relaxed">{cap.problem}</p>
                </div>

                <div className="rounded-xl bg-blue-50/60 p-3 border border-blue-100/80">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                    {s.solutionLabel}
                  </span>
                  <p className="mt-0.5 text-[#0F172A] font-medium leading-relaxed">
                    {cap.solution}
                  </p>
                </div>

                <div className="flex items-start gap-2 pt-1 text-slate-600">
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span>
                    <strong className="font-semibold text-[#0F172A]">
                      {s.howItWorksLabel}
                    </strong>{" "}
                    {cap.howItWorks}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span className="text-slate-700">
                <strong className="font-semibold text-[#0F172A]">{s.benefitLabel}</strong>{" "}
                {cap.benefit}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
