"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Users, Store, Wrench, Building2 } from "lucide-react";
import type { RoleId } from "@/data/roles";
import { getRoleJourneys } from "@/data/i18n/workflows";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ResidentMockup } from "@/components/mockups/ResidentMockup";
import { BusinessDashboardMockup } from "@/components/mockups/BusinessDashboardMockup";
import { ProviderDashboardMockup } from "@/components/mockups/ProviderDashboardMockup";
import { SocietyDashboardMockup } from "@/components/mockups/SocietyDashboardMockup";
import { cn } from "@/lib/utils";

const ICONS: Record<RoleId, typeof Users> = {
  residents: Users,
  businesses: Store,
  "service-partners": Wrench,
  societies: Building2,
};

export function WorkflowTimeline() {
  const { locale } = useLanguage();
  const hw = UI_STRINGS[locale].howItWorksPage;
  const journeys = getRoleJourneys(locale);

  const [activeRole, setActiveRole] = useState<RoleId>("residents");
  const [stepIndex, setStepIndex] = useState(0);

  const journey = journeys.find((j) => j.id === activeRole) || journeys[0];
  const currentStep = journey.steps[stepIndex] || journey.steps[0];

  const handleSelectRole = (id: RoleId) => {
    setActiveRole(id);
    setStepIndex(0);
  };

  return (
    <div className="space-y-12">
      <div
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        role="tablist"
        aria-label="Choose role workflow"
      >
        {journeys.map((item) => {
          const Icon = ICONS[item.id];
          const isActive = item.id === activeRole;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectRole(item.id)}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                isActive
                  ? "border-[var(--brand-orange)] bg-[#0F172A] text-white shadow-md"
                  : "border-slate-200 bg-white text-[#0F172A] hover:border-orange-200"
              )}
            >
              <span
                className={cn(
                  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  isActive ? "bg-[var(--brand-orange)] text-white" : "bg-orange-50 text-[var(--brand-orange)]"
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-bold">{item.title}</div>
                <div
                  className={cn(
                    "mt-0.5 text-xs line-clamp-2",
                    isActive ? "text-slate-300" : "text-slate-500"
                  )}
                >
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-orange-100/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">{journey.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{journey.outcomeSummary}</p>
          </div>
          <span className="self-start rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-xs font-semibold text-[#C2410C]">
            {hw.clickToInspect}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {journey.steps.map((step, idx) => {
            const isSelected = idx === stepIndex;
            const isDone = idx < stepIndex;
            return (
              <div key={idx} className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setStepIndex(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex-1 rounded-2xl border p-4 text-left transition-all h-full cursor-pointer",
                    isSelected
                      ? "border-[var(--brand-orange)] bg-[var(--brand-orange)] text-white shadow-md"
                      : isDone
                      ? "border-emerald-200 bg-emerald-50/75 text-[#0F172A]"
                      : "border-slate-200 bg-[#F7F7F8] text-[#0F172A] hover:border-orange-200"
                  )}
                >
                  <div
                    className={cn(
                      "font-mono text-[11px] font-bold uppercase",
                      isSelected
                        ? "text-orange-100"
                        : isDone
                        ? "text-[#15803D]"
                        : "text-[var(--brand-orange)]"
                    )}
                  >
                    {step.stepNumber}
                  </div>
                  <div className="mt-1 text-sm font-bold">{step.label}</div>
                </motion.button>
                {idx < journey.steps.length - 1 && (
                  <ArrowRight
                    className="hidden md:block h-4 w-4 shrink-0 text-slate-300"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center rounded-2xl border border-orange-100/80 bg-gradient-to-br from-[#FFF7F0] via-white to-[#EFFBF4] p-5 sm:p-6">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block rounded-lg bg-orange-50 border border-orange-200 px-2.5 py-1 font-mono text-xs font-bold text-[#C2410C]">
              {currentStep.uiFocusTag}
            </span>
            <h3 className="text-xl font-bold text-[#0F172A]">{currentStep.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {currentStep.description}
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {currentStep.uiFocusTitle}
            </div>
            <ul className="space-y-2.5">
              {currentStep.uiChecklist.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-green)]">
            {hw.contextualMockupPrefix} {journey.title}
          </span>
        </div>
        {activeRole === "residents" && <ResidentMockup initialMode="home" allowModeSwitch />}
        {activeRole === "businesses" && <BusinessDashboardMockup />}
        {activeRole === "service-partners" && <ProviderDashboardMockup />}
        {activeRole === "societies" && <SocietyDashboardMockup />}
      </div>
    </div>
  );
}
