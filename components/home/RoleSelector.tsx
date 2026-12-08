"use client";

import Image from "next/image";
import {
  Truck,
  ShieldCheck,
  KeyRound,
  Users,
  BellRing,
  MessageSquare,
  Car,
  Check,
  X,
} from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Locale } from "@/data/i18n/types";

const SKYLINE_CARDS: Record<
  Locale,
  {
    gateTitle: string;
    gateMeta: string;
    parkingTitle: string;
    parkingMeta: string;
    orderTitle: string;
    orderMeta: string;
    orderStatus: string;
    serviceTitle: string;
    serviceMeta: string;
    communityTitle: string;
    communityMeta: string;
    chatTitle: string;
    chatMeta: string;
    rwaTitle: string;
    rwaMeta: string;
  }
> = {
  en: {
    gateTitle: "Gate & Visitor Entry",
    gateMeta: "Guard Log & Helper Pass",
    parkingTitle: "Parking & Facilities",
    parkingMeta: "Guest Bay B-12 · Amenity Slot",
    orderTitle: "Business Orders & Offers",
    orderMeta: "Local Kirana & Retail · Radius Delivery",
    orderStatus: "ORDER OUT FOR DELIVERY",
    serviceTitle: "Home Service Booking",
    serviceMeta: "KYC Provider · Doorstep PIN",
    communityTitle: "Community Feed & Events",
    communityMeta: "Local Posts, Polls & RSVPs",
    chatTitle: "Real-Time Society Chat",
    chatMeta: "1:1, Group & Pinned Alerts",
    rwaTitle: "RWA Helpdesk & Shifts",
    rwaMeta: "Complaints, Guards & Documents",
  },
  hi: {
    gateTitle: "गेट और विज़िटर एंट्री",
    gateMeta: "गार्ड लॉग और हेल्पर पास",
    parkingTitle: "पार्किंग और सुविधाएँ",
    parkingMeta: "गेस्ट बे B-12 · एमेनिटी बुकिंग",
    orderTitle: "लोकल बिज़नेस ऑर्डर और ऑफ़र",
    orderMeta: "किराना व रिटेल · लोकल डिलीवरी",
    orderStatus: "डिलीवरी के लिए निकला",
    serviceTitle: "होम सर्विस बुकिंग",
    serviceMeta: "KYC प्रोवाइडर · डोरस्टेप PIN",
    communityTitle: "कम्युनिटी फ़ीड और इवेंट्स",
    communityMeta: "स्थानीय पोस्ट, पोल और RSVP",
    chatTitle: "रियल-टाइम सोसाइटी चैट",
    chatMeta: "1:1, ग्रुप और पिन किए अलर्ट",
    rwaTitle: "RWA हेल्पडेस्क और शिफ़्ट",
    rwaMeta: "शिकायतें, गार्ड और डॉक्यूमेंट्स",
  },
  hinglish: {
    gateTitle: "Gate & Visitor Entry",
    gateMeta: "Guard Log & Helper Pass",
    parkingTitle: "Parking & Facilities",
    parkingMeta: "Guest Bay B-12 · Amenity Slot",
    orderTitle: "Business Orders & Offers",
    orderMeta: "Local Kirana & Retail · Radius Delivery",
    orderStatus: "ORDER OUT FOR DELIVERY",
    serviceTitle: "Home Service Booking",
    serviceMeta: "KYC Provider · Doorstep PIN",
    communityTitle: "Community Feed & Events",
    communityMeta: "Local Posts, Polls & RSVPs",
    chatTitle: "Real-Time Society Chat",
    chatMeta: "1:1, Group & Pinned Alerts",
    rwaTitle: "RWA Helpdesk & Shifts",
    rwaMeta: "Complaints, Guards & Documents",
  },
};

export function RoleSelector() {
  const { locale } = useLanguage();
  const h = UI_STRINGS[locale].home;
  const sc = SKYLINE_CARDS[locale];

  return (
    <section
      id="ecosystem-roles"
      className="relative overflow-hidden py-10 lg:py-14 bg-[#FFFDF9] border-y border-slate-200"
    >
      <SectionBackdrop variant="skyline" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={h.rolesEyebrow}
          title={h.rolesTitle}
          description={h.rolesDesc}
        />

        {/* Realistic Skyline Panorama with Real SmartGali App Modules */}
        <div className="relative mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 font-sans tracking-tight antialiased shadow-xl">
          <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] w-full">
            <Image
              src="/images/skyline-backdrop.jpg"
              alt="Modern Indian residential skyline powered by SmartGali"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-slate-950/30"
              aria-hidden="true"
            />

            {/* Ambient Distant Micro-Chips for Depth (lg+) */}
            <div className="hidden lg:flex absolute left-[24%] top-[14%] items-center gap-1.5 rounded-lg border border-white/80 bg-white/95 px-2.5 py-1 shadow-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-semibold tracking-tight text-[#0F172A]">
                Amenity Booked · 6 PM
              </span>
            </div>
            <div className="hidden lg:flex absolute right-[23%] top-[17%] items-center gap-1.5 rounded-lg border border-white/80 bg-white/95 px-2.5 py-1 shadow-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-orange)]" />
              <span className="text-[10px] font-semibold tracking-tight text-[#0F172A]">
                Guard Shift Synced
              </span>
            </div>

            {/* Top-Left: Compact Society Gate & Visitor Entry */}
            <div className="hidden sm:flex absolute left-5 top-5 lg:left-7 lg:top-6 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">{sc.gateTitle}</div>
                <div className="text-[10px] font-medium text-slate-600">{sc.gateMeta}</div>
              </div>
              <div className="ml-0.5 flex items-center gap-1">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <X className="h-2.5 w-2.5" />
                </span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
              </div>
            </div>

            {/* Mid-Left: Compact Parking & Facilities */}
            <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[var(--brand-green)]">
                <Car className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">
                  {sc.parkingTitle}
                </div>
                <div className="text-[10px] font-medium text-slate-600">{sc.parkingMeta}</div>
              </div>
            </div>

            {/* Bottom-Left: Compact Home Service Booking */}
            <div className="hidden md:flex absolute left-6 bottom-5 lg:left-9 lg:bottom-6 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[var(--brand-orange)]">
                <KeyRound className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">
                  {sc.serviceTitle}
                </div>
                <div className="text-[10px] font-semibold text-[var(--brand-orange)]">
                  {sc.serviceMeta}
                </div>
              </div>
            </div>

            {/* Center Focal Card: Compact Business Orders & Offers */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-3rem)] max-w-[245px] rounded-xl border border-white/90 bg-white/95 p-3 shadow-2xl transition-all">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[var(--brand-orange)]">
                  <Truck className="h-4 w-4" />
                </span>
                <div className="leading-snug">
                  <div className="text-xs font-bold tracking-tight text-[#0F172A]">
                    {sc.orderTitle}
                  </div>
                  <div className="text-[10px] font-medium text-slate-600">{sc.orderMeta}</div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1">
                <span className="text-[10px] font-bold tracking-wide uppercase text-emerald-700">
                  {sc.orderStatus}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Top-Right: Compact Community Feed & Events */}
            <div className="hidden sm:flex absolute right-5 top-5 lg:right-7 lg:top-6 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#F59E0B]">
                <Users className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">
                  {sc.communityTitle}
                </div>
                <div className="text-[10px] font-medium text-slate-600">{sc.communityMeta}</div>
              </div>
            </div>

            {/* Mid-Right: Compact Real-Time Society Chat */}
            <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <MessageSquare className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">{sc.chatTitle}</div>
                <div className="text-[10px] font-medium text-slate-600">{sc.chatMeta}</div>
              </div>
            </div>

            {/* Bottom-Right: Compact RWA Helpdesk & Shifts */}
            <div className="hidden md:flex absolute right-6 bottom-5 lg:right-9 lg:bottom-6 items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-3 py-2 shadow-lg transition-all">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0F172A]">
                <BellRing className="h-3.5 w-3.5" />
              </span>
              <div className="leading-snug">
                <div className="text-[11px] font-bold tracking-tight text-[#0F172A]">{sc.rwaTitle}</div>
                <div className="text-[10px] font-medium text-slate-600">{sc.rwaMeta}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
