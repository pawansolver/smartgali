"use client";

import { useState } from "react";
import {
  Clock,
  KeyRound,
  ShieldCheck,
  Wallet,
  Building2,
  CheckCircle2,
  Briefcase,
} from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MockupFrame } from "@/components/mockups/MockupFrame";
import { cn } from "@/lib/utils";

type ProviderTab = "schedule" | "bookings" | "profile";

export function ProviderDashboardMockup() {
  const { locale } = useLanguage();
  const c = MOCKUP_COPY[locale].provider;

  const [tab, setTab] = useState<ProviderTab>("bookings");
  const [stageIndex, setStageIndex] = useState(3);
  const [pinVerified, setPinVerified] = useState(false);

  return (
    <MockupFrame title={c.frameTitle} subtitle={c.frameSubtitle}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service provider views">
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

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
          <Briefcase className="h-3.5 w-3.5 text-[#EA7C24]" />
          {c.agencyBadge}
        </span>
      </div>

      {tab === "bookings" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-xs font-bold text-[#EA7C24]">
                  {c.bookingRef}
                </div>
                <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                  {c.bookingTitle}
                </div>
                <div className="text-xs text-slate-500">{c.bookingSub}</div>
              </div>
              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-[#EA7C24] border border-orange-100">
                {c.bookingStages[stageIndex]}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {c.bookingStages.map((stage, idx) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => {
                    setStageIndex(idx);
                    if (idx >= 4) setPinVerified(true);
                  }}
                  className={cn(
                    "rounded-lg px-2 py-2 text-[10px] font-semibold border transition-colors text-center",
                    idx <= stageIndex
                      ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24]"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  )}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                  <KeyRound className="h-4 w-4 text-[#F59E0B]" />
                  {c.pinTitle}
                </div>
                <p className="mt-1 text-xs text-slate-700">
                  {c.pinDesc} (<span className="font-mono font-bold">4829</span>).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPinVerified(true);
                  setStageIndex(4);
                }}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold shrink-0 transition-colors",
                  pinVerified
                    ? "bg-emerald-600 text-white"
                    : "bg-[#EA7C24] text-white hover:bg-[#D96B16]"
                )}
              >
                {pinVerified ? c.pinVerifiedBtn : c.pinVerifyCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <Wallet className="h-4 w-4 text-[#EA7C24]" />
              {c.payoutTitle}
            </div>
            <div className="space-y-2 text-xs">
              {c.payoutRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={cn(
                    "rounded-lg p-3 border flex justify-between",
                    idx === c.payoutRows.length - 1
                      ? "bg-orange-50 border-orange-100"
                      : "bg-slate-50 border-slate-100"
                  )}
                >
                  <span
                    className={
                      idx === c.payoutRows.length - 1
                        ? "font-semibold text-[#0F172A]"
                        : "text-slate-600"
                    }
                  >
                    {row.label}
                  </span>
                  <span
                    className={
                      idx === c.payoutRows.length - 1
                        ? "font-semibold text-[#EA7C24]"
                        : "font-mono font-bold text-[#0F172A]"
                    }
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "schedule" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <Clock className="h-4 w-4 text-[#EA7C24]" />
              {c.scheduleTitle}
            </div>
            <div className="space-y-2 text-xs">
              {c.scheduleRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 border border-slate-100"
                >
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-semibold text-[#0F172A]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="text-xs font-bold text-[#0F172A]">{c.slotsTitle}</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {c.sampleSlots.map((slot, idx) => (
                <div
                  key={slot.time}
                  className={cn(
                    "rounded-lg border p-2.5",
                    idx === 2
                      ? "border-amber-200 bg-amber-50 text-amber-900"
                      : idx === 1
                      ? "border-orange-200 bg-orange-50 text-[#EA7C24]"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800"
                  )}
                >
                  <div className="font-mono font-bold">{slot.time}</div>
                  <div className="text-[11px] mt-0.5">{slot.state}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "profile" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <ShieldCheck className="h-4 w-4 text-[#EA7C24]" />
              {c.onboardingTitle}
            </div>
            {c.onboardingSteps.map((step) => (
              <div
                key={step}
                className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 border border-slate-100"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                {step}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <Building2 className="h-4 w-4 text-[#F59E0B]" />
              {c.societyAccessTitle}
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              {c.societyAccessDesc}
            </p>
            <div className="space-y-2 text-xs">
              {c.societyRows.map((row) => (
                <div
                  key={row.society}
                  className="rounded-lg bg-slate-50 p-2.5 border border-slate-100"
                >
                  <div className="font-semibold text-[#0F172A]">{row.society}</div>
                  <div className="text-[11px] text-[#EA7C24] mt-0.5">{row.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </MockupFrame>
  );
}
