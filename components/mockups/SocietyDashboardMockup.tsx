"use client";

import { useState } from "react";
import {
  Building2,
  Shield,
  Users,
  Car,
  ClipboardList,
  Vote,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MockupFrame } from "@/components/mockups/MockupFrame";
import { cn } from "@/lib/utils";

type SocietyWorkspaceTab = "admin" | "resident" | "committee" | "guard";

interface SocietyDashboardMockupProps {
  initialTab?: SocietyWorkspaceTab;
}

export function SocietyDashboardMockup({
  initialTab = "admin",
}: SocietyDashboardMockupProps) {
  const { locale } = useLanguage();
  const c = MOCKUP_COPY[locale].society;

  const [workspace, setWorkspace] = useState<SocietyWorkspaceTab>(initialTab);
  const [pollChoice, setPollChoice] = useState<"optionA" | "optionB">("optionA");
  const [selectedGateIdx, setSelectedGateIdx] = useState(0);
  const [selectedSlotId, setSelectedSlotId] = useState("B1-03");

  const parkingSlots = [
    { id: "B1-01", type: c.slotTypes.resident, vehicle: c.slotVehicles.occ1, status: "occupied" },
    { id: "B1-02", type: c.slotTypes.resident, vehicle: c.slotVehicles.occ2, status: "occupied" },
    { id: "B1-03", type: c.slotTypes.guest, vehicle: c.slotVehicles.res2h, status: "guest" },
    { id: "B1-04", type: c.slotTypes.guest, vehicle: c.slotVehicles.avail, status: "open" },
    { id: "B1-05", type: c.slotTypes.resident, vehicle: c.slotVehicles.mismatch, status: "violation" },
    { id: "B1-06", type: c.slotTypes.guest, vehicle: c.slotVehicles.avail, status: "open" },
  ];

  const activeSlot = parkingSlots.find((s) => s.id === selectedSlotId) || parkingSlots[0];
  const selectedGate = c.gates[selectedGateIdx] || c.gates[0];
  const tabIcons = {
    admin: Building2,
    resident: Users,
    committee: ClipboardList,
    guard: Shield,
  };

  return (
    <MockupFrame title={c.frameTitle} subtitle={c.frameSubtitle}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Society workspace role">
          {c.tabs.map((item) => {
            const Icon = tabIcons[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={workspace === item.id}
                onClick={() => setWorkspace(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                  workspace === item.id
                    ? "border-[#EA7C24] bg-[#EA7C24] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
          {c.rbacPill}
        </span>
      </div>

      {workspace === "admin" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA7C24]">
                {c.adminQueueTitle}
              </span>
              <span className="text-[11px] font-medium text-slate-500">{c.adminScope}</span>
            </div>
            {c.adminQueueItems.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-slate-100 bg-slate-50 p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0F172A]">{item.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{item.meta}</div>
                </div>
                <span className="self-start sm:self-center rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-[#EA7C24] border border-orange-100 shrink-0">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                <Car className="h-4 w-4 text-[#EA7C24]" />
                {c.parkingTitle}
              </span>
              <span className="text-[11px] text-slate-500">{c.parkingArea}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {parkingSlots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={cn(
                    "rounded-xl border p-2.5 text-left transition-all",
                    selectedSlotId === slot.id && "ring-2 ring-[#EA7C24]",
                    slot.status === "occupied" && "border-slate-200 bg-slate-50",
                    slot.status === "guest" && "border-orange-200 bg-orange-50",
                    slot.status === "open" && "border-emerald-200 bg-emerald-50",
                    slot.status === "violation" && "border-amber-300 bg-amber-50"
                  )}
                >
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#0F172A]">
                    <span>{slot.id}</span>
                    {slot.status === "violation" && (
                      <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" />
                    )}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-slate-700">{slot.type}</div>
                  <div className="text-[10px] text-slate-500">{slot.vehicle}</div>
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 border border-slate-100">
              {c.selectedSlotPrefix}{" "}
              <strong className="font-mono text-[#0F172A]">{activeSlot.id}</strong>:{" "}
              {activeSlot.type} Â· {activeSlot.vehicle} ({c.auditTrackedSuffix})
            </div>
          </div>
        </div>
      )}

      {workspace === "resident" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <Vote className="h-4 w-4 text-[#EA7C24]" />
              {c.pollTitle}
            </div>
            <p className="text-xs font-medium text-slate-700">{c.pollQuestion}</p>
            <div className="space-y-2">
              {c.pollOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPollChoice(opt.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium",
                    pollChoice === opt.id
                      ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24] font-semibold"
                      : "border-slate-200 bg-white text-slate-700"
                  )}
                >
                  <span>{opt.label}</span>
                  {pollChoice === opt.id && <CheckCircle2 className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <PhoneCall className="h-4 w-4 text-[#F59E0B]" />
              {c.emergencyTitle}
            </div>
            <div className="space-y-2 text-xs">
              {c.residentRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 flex justify-between"
                >
                  <span className="font-medium text-[#0F172A]">{row.label}</span>
                  <span className="text-[#EA7C24] font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {workspace === "committee" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {c.committeeCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
            >
              <div className="text-xs font-bold text-[#0F172A]">{card.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      )}

      {workspace === "guard" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {c.guardGatesTitle}
            </div>
            <div className="flex flex-wrap gap-2">
              {c.gates.map((gate, idx) => (
                <button
                  key={gate}
                  type="button"
                  onClick={() => setSelectedGateIdx(idx)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1.5 text-xs font-semibold",
                    selectedGateIdx === idx
                      ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24]"
                      : "border-slate-200 bg-white text-slate-700"
                  )}
                >
                  {gate}
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100 text-xs">
              <div className="font-semibold text-[#0F172A]">
                {c.activeDutyPrefix} {selectedGate}
              </div>
              <div className="text-slate-500 mt-1">{c.shiftDetails}</div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#EA7C24]">
              {c.liveGateQueuePrefix} ({selectedGate})
            </div>
            {c.gateQueueRows.map((row) => (
              <div
                key={row.entry}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs border border-slate-100"
              >
                <div>
                  <div className="font-semibold text-[#0F172A]">{row.entry}</div>
                  <div className="text-[11px] text-slate-500">{row.type}</div>
                </div>
                <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[10px] font-semibold text-[#0F172A]">
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </MockupFrame>
  );
}
