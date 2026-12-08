"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { PillarId } from "@/data/modules";
import { getDocumentedModules, getPlatformPillars } from "@/data/i18n/modules";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function ModulesExplorer() {
  const { locale } = useLanguage();
  const p = UI_STRINGS[locale].platformPage;
  const h = UI_STRINGS[locale].home;
  const s = UI_STRINGS[locale].solutionsShared;
  const pillars = getPlatformPillars(locale);
  const allModules = getDocumentedModules(locale);

  const [selectedPillar, setSelectedPillar] = useState<PillarId | "all">("all");

  const visibleModules =
    selectedPillar === "all"
      ? allModules
      : allModules.filter((m) => m.pillarId === selectedPillar);

  return (
    <div className="space-y-12">
      <div id="pillars" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => {
          const isSelected = selectedPillar === pillar.id;
          return (
            <div
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={cn(
                "rounded-2xl border p-6 transition-all bg-white",
                isSelected
                  ? "border-[#2563EB] ring-2 ring-blue-100 shadow-md"
                  : "border-slate-200 hover:border-blue-200"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold rounded-lg bg-[#0F172A] px-2.5 py-1 text-white">
                  {h.pillarWord} {pillar.number}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {pillar.moduleIds.length}{" "}
                  {pillar.moduleIds.length === 1 ? p.moduleSingular : p.modulePlural}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>

              <ul className="mt-4 space-y-1.5">
                {pillar.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPillar(isSelected ? "all" : pillar.id)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                {isSelected ? p.showAll15 : p.filterModulesInPillar}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      <div id="modules" className="space-y-6 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold text-[#0F172A]">{p.all15Heading}</h3>
            <p className="mt-1 text-sm text-slate-600">{p.all15Desc}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedPillar("all")}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold",
                selectedPillar === "all"
                  ? "border-[#2563EB] bg-[#2563EB] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {p.all15Pill}
            </button>
            {pillars.map((pil) => (
              <button
                key={pil.id}
                type="button"
                onClick={() => setSelectedPillar(pil.id)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-semibold",
                  selectedPillar === pil.id
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                {pil.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold rounded-md bg-blue-50 px-2 py-0.5 text-[#2563EB] border border-blue-100">
                    {p.modulePrefix} {mod.number}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    {pillars.find((pil) => pil.id === mod.pillarId)?.shortTitle}
                  </span>
                </div>

                <h4 className="mt-3 text-base font-bold text-[#0F172A]">{mod.name}</h4>

                <div className="mt-3 space-y-2 text-xs leading-relaxed">
                  <p className="text-slate-600">
                    <strong className="text-[#0F172A]">{s.problemLabel}:</strong> {mod.problem}
                  </p>
                  <p className="text-slate-700">
                    <strong className="text-[#2563EB]">{s.solutionLabel}:</strong>{" "}
                    {mod.solution}
                  </p>
                  <p className="text-slate-600">
                    <strong className="text-[#0F172A]">{s.howItWorksLabel}</strong>{" "}
                    {mod.howItWorks}
                  </p>
                  <p className="text-emerald-800 bg-emerald-50/70 rounded-lg px-2.5 py-1.5 border border-emerald-100">
                    <strong>{s.benefitLabel}</strong> {mod.benefit}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                {mod.subsystems.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-md bg-slate-50 border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
