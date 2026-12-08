"use client";

import Link from "next/link";
import { Cpu, ShieldCheck, ArrowRight } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getRbacRoles, getTechStackItems } from "@/data/i18n/platform";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ArchitectureDiagram } from "@/components/platform/ArchitectureDiagram";
import { ModulesExplorer } from "@/components/platform/ModulesExplorer";
import { AdminPortalMockup } from "@/components/mockups/AdminPortalMockup";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";

export function PlatformPageView() {
  const { locale } = useLanguage();
  const p = UI_STRINGS[locale].platformPage;
  const stackItems = getTechStackItems(locale);
  const rbacRoles = getRbacRoles(locale);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#0F172A] pt-16 pb-20 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-blue-300">
              {p.eyebrow}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {p.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {p.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#architecture"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
              >
                {p.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                {p.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="architecture" className="py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={p.archEyebrow}
            title={p.archTitle}
            description={p.archDesc}
          />
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={p.stackEyebrow}
            title={p.stackTitle}
            description={p.stackDesc}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stackItems.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={p.modulesEyebrow}
            title={p.modulesTitle}
            description={p.modulesDesc}
          />
          <ModulesExplorer />
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={p.rbacEyebrow}
            title={p.rbacTitle}
            description={p.rbacDesc}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rbacRoles.map((item) => (
              <article
                key={item.role}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  <ShieldCheck className="h-4 w-4" />
                  {item.scope}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#0F172A]">{item.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.permissions}
                </p>
              </article>
            ))}
          </div>

          <AdminPortalMockup />
        </div>
      </section>

      <EnterpriseCTA />
    </>
  );
}
