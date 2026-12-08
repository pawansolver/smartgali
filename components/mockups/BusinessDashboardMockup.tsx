"use client";

import { useState } from "react";
import {
  CheckCircle2,
  PackageCheck,
  Tags,
  MapPin,
  FileCheck2,
  TrendingUp,
  MessageSquare,
} from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MockupFrame } from "@/components/mockups/MockupFrame";
import { cn } from "@/lib/utils";

type BusinessTab = "catalog" | "onboarding" | "orders";

export function BusinessDashboardMockup() {
  const { locale } = useLanguage();
  const c = MOCKUP_COPY[locale].business;

  const [tab, setTab] = useState<BusinessTab>("catalog");
  const [activeProductStep, setActiveProductStep] = useState(3);
  const [selectedSkuIdx, setSelectedSkuIdx] = useState(1);

  const selectedSku = c.rows[selectedSkuIdx]?.sku || c.rows[0].sku;

  return (
    <MockupFrame title={c.frameTitle} subtitle={c.frameSubtitle}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Business dashboard views">
          {c.tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                tab === item.id
                  ? "border-[#EA7C24] bg-[#EA7C24] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <FileCheck2 className="h-3.5 w-3.5" />
          {c.kycVerifiedBadge}
        </span>
      </div>

      {tab === "catalog" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {c.wizardTitle}
            </div>
            <div className="mt-3 space-y-1.5">
              {c.productSteps.map((label, idx) => {
                const isActive = idx === activeProductStep;
                const isPast = idx < activeProductStep;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveProductStep(idx)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium border transition-colors",
                      isActive
                        ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24] font-semibold"
                        : "border-slate-100 bg-slate-50/70 text-slate-700 hover:bg-slate-100/70"
                    )}
                  >
                    <span>{label}</span>
                    {isPast ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    ) : isActive ? (
                      <span className="rounded bg-[#EA7C24] px-1.5 py-0.5 text-[10px] text-white">
                        {c.editingTag}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">{c.nextTag}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-[#EA7C24]">
                    {c.stepPreviewPrefix} {activeProductStep + 1} Â· {c.wizardTitle}
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                    {c.stepPreviewTitle}
                  </div>
                </div>
                <Tags className="h-4 w-4 text-[#F59E0B]" />
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      {c.tableHeaders.map((header) => (
                        <th key={header} className="pb-2 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {c.rows.map((row, idx) => (
                      <tr
                        key={row.sku}
                        onClick={() => setSelectedSkuIdx(idx)}
                        className={cn(
                          "cursor-pointer transition-colors",
                          selectedSkuIdx === idx ? "bg-orange-50/70" : "hover:bg-slate-50"
                        )}
                      >
                        <td className="py-2.5 font-semibold text-[#0F172A]">{row.sku}</td>
                        <td className="py-2.5 font-mono text-slate-700">{row.rate}</td>
                        <td className="py-2.5 text-slate-600">{row.gst}</td>
                        <td className="py-2.5 font-mono text-[#EA7C24] font-semibold">
                          {row.bulk}
                        </td>
                        <td className="py-2.5">
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            {row.stock}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                {c.sampleNotePrefix} <strong>{selectedSku}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "onboarding" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {c.onboardingTitle}
            </div>
            {c.onboardingSteps.map((item) => (
              <div
                key={item.step}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-[#EA7C24]">{item.step}</span>
                  <span className="font-medium text-[#0F172A]">{item.label}</span>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EA7C24]">
                <MapPin className="h-4 w-4" />
                {c.coverageEyebrow}
              </div>
              <h4 className="mt-2 text-sm font-bold text-[#0F172A]">
                {c.coverageTitle}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {c.coverageDesc}
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-orange-200 bg-orange-50/50 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F172A]">
                  {c.coverageRadiusLabel}
                </span>
                <span className="font-mono font-bold text-[#EA7C24]">
                  {c.coverageRadiusValue}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {c.coverageTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <PackageCheck className="h-4 w-4 text-[#EA7C24]" />
              {c.ordersHeading}
            </div>
            {c.sampleOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-lg bg-slate-50 p-3 border border-slate-100 text-xs"
              >
                <div className="flex items-center justify-between font-semibold text-[#0F172A]">
                  <span className="font-mono">{order.id}</span>
                  <span className="text-[#EA7C24]">{order.state}</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {order.type} Â· {order.pay}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <MessageSquare className="h-4 w-4 text-[#F59E0B]" />
              {c.enquiriesHeading}
            </div>
            <div className="rounded-lg bg-amber-50/70 p-3 border border-amber-200 text-xs">
              <div className="font-semibold text-[#0F172A]">{c.enquiryTitle}</div>
              <p className="mt-1 text-[11px] text-slate-600">{c.enquiryDesc}</p>
              <span className="mt-2 inline-block text-[11px] font-semibold text-[#EA7C24]">
                {c.enquiryLink}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              {c.analyticsHeading}
            </div>
            <div className="space-y-2 text-xs">
              {c.analyticsCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg bg-slate-50 p-2.5 border border-slate-100"
                >
                  <div className="font-semibold text-[#0F172A]">{card.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </MockupFrame>
  );
}
