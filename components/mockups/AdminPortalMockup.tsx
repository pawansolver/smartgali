"use client";

import { useState } from "react";
import { ShieldCheck, KeyRound, MapPin, ScrollText } from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MockupFrame } from "@/components/mockups/MockupFrame";
import { cn } from "@/lib/utils";

type AdminSection = "kyc" | "rbac" | "locations";

export function AdminPortalMockup() {
  const { locale } = useLanguage();
  const c = MOCKUP_COPY[locale].admin;
  const [section, setSection] = useState<AdminSection>("kyc");

  const icons = {
    kyc: ShieldCheck,
    rbac: KeyRound,
    locations: MapPin,
  };

  return (
    <MockupFrame title={c.frameTitle} subtitle={c.frameSubtitle} darkHeader>
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Super Admin sections">
        {c.tabs.map((tab) => {
          const Icon = icons[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={section === tab.id}
              onClick={() => setSection(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                section === tab.id
                  ? "border-[#EA7C24] bg-[#EA7C24] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {section === "kyc" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {c.pendingKycTitle}
            </div>
            {c.kycRows.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs"
              >
                <div>
                  <div className="font-semibold text-[#0F172A]">{row.name}</div>
                  <div className="text-[11px] text-slate-500">{row.layer}</div>
                </div>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#EA7C24] border border-orange-100">
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <ScrollText className="h-3.5 w-3.5 text-[#F59E0B]" />
              {c.auditTitle}
            </div>
            <p className="text-xs leading-relaxed text-slate-600">{c.auditDesc}</p>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100 font-mono text-[11px] text-slate-700 space-y-1">
              <div>[AUDIT] BUSINESS_KYC_REVIEWED Â· status: VERIFIED</div>
              <div>[AUDIT] SERVICE_LISTING_APPROVED Â· status: ACTIVE</div>
              <div>[AUDIT] REPORT_MODERATION_ACTION Â· logged</div>
            </div>
          </div>
        </div>
      )}

      {section === "rbac" && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-bold text-[#0F172A] mb-3">{c.rbacTitle}</div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {c.rbacCards.map((item) => (
              <div
                key={item.role}
                className="rounded-lg bg-slate-50 p-3 border border-slate-100"
              >
                <div className="font-semibold text-[#0F172A]">{item.role}</div>
                <div className="text-[11px] text-slate-600 mt-1">{item.scope}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "locations" && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="text-xs font-bold text-[#0F172A]">{c.locationsTitle}</div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            {c.locationLevels.map((level, i) => (
              <div key={level} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="font-mono text-[10px] font-bold text-[#EA7C24]">0{i + 1}</div>
                <div className="mt-1 font-semibold text-[#0F172A]">{level}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600">{c.locationsDesc}</p>
        </div>
      )}
    </MockupFrame>
  );
}
