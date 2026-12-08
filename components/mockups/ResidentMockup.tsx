"use client";

import { useState } from "react";
import {
  MapPin,
  Store,
  Wrench,
  MessageSquare,
  Bell,
  ShoppingBag,
  CalendarDays,
  CheckCircle2,
  KeyRound,
  Truck,
  Users,
} from "lucide-react";
import { MOCKUP_COPY } from "@/data/i18n/mockups";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MockupFrame } from "@/components/mockups/MockupFrame";
import { cn } from "@/lib/utils";

export type ResidentMockupMode = "home" | "marketplace" | "services" | "community";

interface ResidentMockupProps {
  initialMode?: ResidentMockupMode;
  allowModeSwitch?: boolean;
}

export function ResidentMockup({
  initialMode = "home",
  allowModeSwitch = true,
}: ResidentMockupProps) {
  const { locale } = useLanguage();
  const c = MOCKUP_COPY[locale].resident;

  const [mode, setMode] = useState<ResidentMockupMode>(initialMode);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(1);
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [selectedSlot, setSelectedSlot] = useState("11:00 AM â€“ 12:00 PM");
  const [rsvpGoing, setRsvpGoing] = useState(true);

  const activeVariant = c.variants[selectedVariantIdx] || c.variants[0];
  const tileIcons = [Store, Wrench, Users, CalendarDays];

  return (
    <MockupFrame title={c.frameTitle} subtitle={c.frameSubtitle}>
      {allowModeSwitch && (
        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Resident app views">
          {c.modes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              onClick={() => setMode(item.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors border",
                mode === item.id
                  ? "border-[#EA7C24] bg-[#EA7C24] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 mx-auto w-full max-w-[330px] rounded-[28px] border-[6px] border-[#0F172A] bg-white shadow-lg overflow-hidden">
          <div className="bg-[#0F172A] px-4 py-3 text-white">
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1 font-medium text-white">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                {c.flatPin}
              </span>
              <Bell className="h-3.5 w-3.5 text-slate-300" />
            </div>
            <div className="mt-2 rounded-lg bg-slate-800/90 px-3 py-1.5 text-[11px] text-slate-300">
              {c.searchPlaceholder}
            </div>
          </div>

          <div className="p-3.5 space-y-3 bg-[#F8FAFC] min-h-[340px]">
            {mode === "home" && (
              <>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {c.quickTiles.map((label, idx) => {
                    const Icon = tileIcons[idx % tileIcons.length];
                    return (
                      <div
                        key={label}
                        className="rounded-xl border border-slate-200 bg-white py-2 px-1"
                      >
                        <Icon className="mx-auto h-4 w-4 text-[#EA7C24]" />
                        <div className="mt-1 text-[10px] font-semibold text-[#0F172A]">
                          {label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-[#EA7C24]">
                      {c.societyNoticeTitle}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">
                      {c.pinned}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                    {c.noticeText}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A]">
                      {c.activeBooking}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                      PIN: 4829
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">{c.bookingSub}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="text-xs font-bold text-[#0F172A]">
                    {c.nearbyStoresHeading}
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {c.stores.map((s) => (
                      <div
                        key={s.shop}
                        className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px]"
                      >
                        <span className="font-medium text-[#0F172A]">{s.shop}</span>
                        <span className="text-slate-500">{s.mode}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {mode === "marketplace" && (
              <>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">
                        {c.sampleStoreName}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {c.sampleStoreMeta}
                      </div>
                    </div>
                    <ShoppingBag className="h-4 w-4 text-[#EA7C24]" />
                  </div>

                  <div className="mt-3 border-t border-slate-100 pt-2.5">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      {c.productTitle}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {c.variants.map((variant, idx) => (
                        <button
                          key={variant}
                          type="button"
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={cn(
                            "rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-colors",
                            selectedVariantIdx === idx
                              ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24]"
                              : "border-slate-200 bg-white text-slate-600"
                          )}
                        >
                          {variant}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2.5">
                  <div className="text-xs font-semibold text-[#0F172A]">
                    {c.fulfillmentHeading}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-[11px] font-semibold flex items-center justify-center gap-1",
                        fulfillment === "delivery"
                          ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24]"
                          : "border-slate-200 text-slate-600"
                      )}
                    >
                      <Truck className="h-3.5 w-3.5" /> {c.homeDelivery}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-[11px] font-semibold flex items-center justify-center gap-1",
                        fulfillment === "pickup"
                          ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24]"
                          : "border-slate-200 text-slate-600"
                      )}
                    >
                      <Store className="h-3.5 w-3.5" /> {c.storePickup}
                    </button>
                  </div>
                  <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] text-slate-600">
                    {c.selectedLabel} <strong className="text-[#0F172A]">{activeVariant}</strong> Â·{" "}
                    {fulfillment === "delivery" ? c.deliverySelected : c.pickupSelected} Â· Razorpay / COD
                  </div>
                </div>
              </>
            )}

            {mode === "services" && (
              <>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-[#0F172A]">
                      {c.serviceTitle}
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                      {c.societyApproved}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{c.serviceSub}</p>
                  <div className="mt-3">
                    <div className="text-[11px] font-semibold text-slate-700 mb-1.5">
                      {c.availableSlotsHeading}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {["09:30 AM â€“ 10:30 AM", "11:00 AM â€“ 12:00 PM", "03:00 PM â€“ 04:00 PM"].map(
                        (slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={cn(
                              "rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium",
                              selectedSlot === slot
                                ? "border-[#EA7C24] bg-orange-50 text-[#EA7C24] font-semibold"
                                : "border-slate-200 text-slate-600"
                            )}
                          >
                            {slot}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                      <KeyRound className="h-3.5 w-3.5 text-[#F59E0B]" />
                      {c.safetyPinTitle}
                    </span>
                    <span className="font-mono text-sm font-bold tracking-widest text-[#0F172A]">
                      4829
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-700">
                    {c.safetyPinSubPrefix} <strong>{selectedSlot}</strong>.
                  </p>
                </div>
              </>
            )}

            {mode === "community" && (
              <>
                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-[#EA7C24]">
                      {c.eventBadge}
                    </span>
                    <span className="text-[10px] text-slate-500">{c.eventTime}</span>
                  </div>
                  <div className="text-xs font-bold text-[#0F172A]">
                    {c.eventTitle}
                  </div>
                  <button
                    type="button"
                    onClick={() => setRsvpGoing((prev) => !prev)}
                    className={cn(
                      "w-full rounded-lg py-1.5 text-xs font-semibold border transition-colors",
                      rsvpGoing
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-[#EA7C24] bg-[#EA7C24] text-white"
                    )}
                  >
                    {rsvpGoing ? c.rsvpDone : c.rsvpCta}
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                    <MessageSquare className="h-3.5 w-3.5 text-[#EA7C24]" />
                    {c.chatTitle}
                  </div>
                  <div className="space-y-1.5 text-[11px]">
                    <div className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-700">
                      <strong className="text-[#0F172A]">{c.chatSender}</strong> {c.chatMsg1}
                    </div>
                    <div className="rounded-lg bg-orange-50 px-2.5 py-1.5 text-[#0F172A] ml-4">
                      {c.chatMsg2}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#EA7C24]">
              {c.workflowEyebrow}
            </div>
            <h4 className="mt-1.5 text-lg font-bold text-[#0F172A]">
              {c.modeHeadlines[mode]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {c.modeDescriptions[mode]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {c.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="h-4 w-4 text-[#EA7C24] shrink-0" />
                  {item.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}
