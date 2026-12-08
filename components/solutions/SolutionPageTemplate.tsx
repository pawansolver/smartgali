"use client";

import { Building2, Users, ClipboardList, Shield, CheckCircle2 } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getSocietyWorkspaceViews } from "@/data/i18n/solutions-providers-societies";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FeatureGrid, type SolutionKey } from "@/components/shared/FeatureGrid";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";
import { ResidentMockup } from "@/components/mockups/ResidentMockup";
import { BusinessDashboardMockup } from "@/components/mockups/BusinessDashboardMockup";
import { ProviderDashboardMockup } from "@/components/mockups/ProviderDashboardMockup";
import { SocietyDashboardMockup } from "@/components/mockups/SocietyDashboardMockup";

const VIEW_ICONS = {
  admin: Building2,
  resident: Users,
  committee: ClipboardList,
  guard: Shield,
};

interface SolutionPageTemplateProps {
  solutionKey: SolutionKey;
}

export function SolutionPageTemplate({ solutionKey }: SolutionPageTemplateProps) {
  const { locale } = useLanguage();
  const pages = UI_STRINGS[locale].solutionPages;
  const copy = pages[solutionKey];

  const ctaHrefByRole: Record<SolutionKey, string> = {
    residents: "/contact?role=Resident",
    businesses: "/contact?type=partner&role=Business+Owner",
    servicePartners: "/contact?type=partner&role=Service+Provider",
    societies: "/contact?role=RWA",
  };

  const sectionAnchorId =
    solutionKey === "societies"
      ? "security"
      : solutionKey === "businesses" || solutionKey === "servicePartners"
      ? "onboarding"
      : undefined;

  const societyViews =
    solutionKey === "societies" ? getSocietyWorkspaceViews(locale) : [];

  return (
    <>
      <SolutionHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        description={copy.description}
        primaryCtaLabel={copy.primaryCta}
        primaryCtaHref={ctaHrefByRole[solutionKey]}
        secondaryCtaLabel={copy.secondaryCta}
        secondaryCtaHref="/how-it-works"
        highlights={copy.highlights}
      />

      <section id={sectionAnchorId} className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={copy.mockupEyebrow}
            title={copy.mockupTitle}
            description={copy.mockupDesc}
          />

          {solutionKey === "residents" && <ResidentMockup initialMode="home" allowModeSwitch />}
          {solutionKey === "businesses" && <BusinessDashboardMockup />}
          {solutionKey === "servicePartners" && <ProviderDashboardMockup />}
          {solutionKey === "societies" && (
            <>
              <SocietyDashboardMockup initialTab="admin" />

              <div className="pt-4">
                <h3 className="text-xl font-bold text-[#0F172A] mb-6 text-center">
                  {pages.societies.fourViewsTitle}
                </h3>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {societyViews.map((view) => {
                    const Icon = VIEW_ICONS[view.id];
                    return (
                      <article
                        key={view.id}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                              {view.role} {pages.societies.workspaceSuffix}
                            </div>
                            <h4 className="text-base font-bold text-[#0F172A]">
                              {view.headline}
                            </h4>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {view.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {view.focusModules.map((mod) => (
                            <span
                              key={mod}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {view.sampleActions.map((act) => (
                            <div
                              key={act.label}
                              className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs border border-slate-100"
                            >
                              <div className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                                <div>
                                  <div className="font-semibold text-[#0F172A]">
                                    {act.label}
                                  </div>
                                  <div className="text-[11px] text-slate-500">
                                    {act.meta}
                                  </div>
                                </div>
                              </div>
                              <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700 shrink-0">
                                {act.badge}
                              </span>
                            </div>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={copy.gridEyebrow}
            title={copy.gridTitle}
            description={copy.gridDesc}
          />
          <FeatureGrid solutionKey={solutionKey} />
        </div>
      </section>

      <EnterpriseCTA title={copy.ctaTitle} subtitle={copy.ctaSubtitle} />
    </>
  );
}
