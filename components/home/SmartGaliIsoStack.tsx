"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Layers,
  ShieldCheck,
  Sparkles,
  Store,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Locale } from "@/data/i18n/types";
import { cn } from "@/lib/utils";

interface StackStep {
  num: string;
  side: "left" | "right";
  isMain?: boolean;
  href: string;
  icon: typeof Sparkles;
  title: Record<Locale, string>;
  meta: Record<Locale, string>;
  badge?: Record<Locale, string>;
  collapsedY: number;
  expandedY: number;
  cardTopPercent: number;
}

const STACK_STEPS: StackStep[] = [
  {
    num: "05",
    side: "right",
    href: "/about",
    icon: Sparkles,
    title: {
      en: "Neighbourhood Outcomes",
      hi: "समुदाय परिणाम",
      hinglish: "Neighbourhood Outcomes",
    },
    meta: {
      en: "Safe Homes · Loyal Shops · RWAs",
      hi: "सुरक्षित घर · भरोसेमंद दुकान · RWA",
      hinglish: "Safe Homes · Loyal Shops · RWAs",
    },
    collapsedY: -44,
    expandedY: -120,
    cardTopPercent: 6,
  },
  {
    num: "04",
    side: "left",
    href: "/solutions/societies",
    icon: Building2,
    title: {
      en: "Society & Gate Ops",
      hi: "सोसाइटी और गेट सुरक्षा",
      hinglish: "Society & Gate Ops",
    },
    meta: {
      en: "Visitor Pass · Guards · Parking",
      hi: "विज़िटर पास · गार्ड · पार्किंग",
      hinglish: "Visitor Pass · Guards · Parking",
    },
    collapsedY: -22,
    expandedY: -60,
    cardTopPercent: 25,
  },
  {
    num: "03",
    side: "right",
    isMain: true,
    href: "/solutions/service-partners",
    icon: Wrench,
    title: {
      en: "Home Services & 4-PIN",
      hi: "होम सर्विस और 4-PIN",
      hinglish: "Home Services & 4-PIN",
    },
    meta: {
      en: "Verified Pros · Fixed Slots · PIN",
      hi: "सत्यापित कारीगर · स्लॉट · PIN",
      hinglish: "Verified Pros · Fixed Slots · PIN",
    },
    badge: {
      en: "CORE",
      hi: "कोर",
      hinglish: "CORE",
    },
    collapsedY: 0,
    expandedY: 0,
    cardTopPercent: 44,
  },
  {
    num: "02",
    side: "left",
    href: "/solutions/businesses",
    icon: Store,
    title: {
      en: "Local Shops & Kirana",
      hi: "लोकल दुकान व किराना",
      hinglish: "Local Shops & Kirana",
    },
    meta: {
      en: "Live Catalog · Offers · Orders",
      hi: "लाइव कैटलॉग · ऑफ़र · ऑर्डर",
      hinglish: "Live Catalog · Offers · Orders",
    },
    collapsedY: 22,
    expandedY: 60,
    cardTopPercent: 62,
  },
  {
    num: "01",
    side: "right",
    href: "/how-it-works",
    icon: ShieldCheck,
    title: {
      en: "Verified Street Pin",
      hi: "सत्यापित मोहल्ला पिन",
      hinglish: "Verified Street Pin",
    },
    meta: {
      en: "OTP Resident · Locality · Chat",
      hi: "OTP निवासी · क्षेत्र · चैट",
      hinglish: "OTP Resident · Locality · Chat",
    },
    collapsedY: 44,
    expandedY: 120,
    cardTopPercent: 79,
  },
];

const STACK_HINT: Record<Locale, { hover: string; collapse: string }> = {
  en: {
    hover: "Hover or tap stack to inspect all 5 SmartGali layers",
    collapse: "5 Connected SmartGali Layers",
  },
  hi: {
    hover: "सभी 5 SmartGali स्तर देखने के लिए होवर या टैप करें",
    collapse: "5 जुड़े हुए SmartGali स्तर",
  },
  hinglish: {
    hover: "5 SmartGali layers dekhne ke liye hover ya tap karein",
    collapse: "5 Connected SmartGali Layers",
  },
};

export function SmartGaliIsoStack() {
  const { locale } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const hintText = expanded
    ? STACK_HINT[locale].collapse
    : STACK_HINT[locale].hover;

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="relative mx-auto flex w-full max-w-[740px] flex-col items-center justify-center select-none"
    >
      {/* Clean Frameless Vercel-Style Interactive Architectural Stage */}
      <div
        onClick={() => setExpanded((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        aria-label={STACK_HINT[locale].hover}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setExpanded((prev) => !prev);
          }
        }}
        className="relative flex h-[390px] sm:h-[435px] lg:h-[455px] w-full items-center justify-center cursor-pointer focus:outline-none"
      >
        {/* Crisp Architectural Floor Diamond Grid Under Stack */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            maskImage:
              "radial-gradient(closest-side, rgba(0,0,0,0.92) 38%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(closest-side, rgba(0,0,0,0.92) 38%, transparent 92%)",
          }}
          aria-hidden="true"
        >
          <div
            className="h-[480px] w-[480px]"
            style={{
              transform: "rotateX(58deg) rotateZ(-45deg)",
              backgroundImage:
                "linear-gradient(to right, rgba(15,23,42,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.14) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
          />
        </div>

        {/* Clean Hairline Isometric Axis Rings */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500",
            expanded ? "opacity-45 scale-105" : "opacity-95 scale-100"
          )}
          style={{ perspective: "1200px" }}
          aria-hidden="true"
        >
          <div
            className="relative flex h-[330px] w-[330px] sm:h-[400px] sm:w-[400px] items-center justify-center"
            style={{
              transform: "rotateX(62deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-stone-400/45"
            />
            <motion.div
              animate={prefersReduced ? undefined : { rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[46px] sm:inset-[54px] rounded-full border border-dashed border-stone-400/55"
            />
            <div className="absolute inset-[92px] sm:inset-[108px] rounded-full border border-orange-400/40" />
          </div>
        </div>

        {/* Soft Ambient Floor Shadow Beneath Stack */}
        <div
          className="pointer-events-none absolute bottom-12 h-24 w-64 rounded-full bg-slate-900/10 blur-2xl"
          aria-hidden="true"
        />

        {/* Center 3D Isometric Sculpted Stack */}
        <div
          className="relative flex h-full w-[220px] sm:w-[250px] items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {STACK_STEPS.slice()
            .reverse()
            .map((layer) => {
              const isTop = layer.num === "05";
              const isCore = Boolean(layer.isMain);
              const targetY = expanded ? layer.expandedY : layer.collapsedY;
              const zIndex = Number(layer.num);

              return (
                <motion.div
                  key={layer.num}
                  initial={false}
                  animate={{
                    y: targetY,
                    scale: expanded && isCore ? 1.04 : 1,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0.1 }
                      : {
                          type: "spring",
                          stiffness: 185,
                          damping: 22,
                        }
                  }
                  style={{ zIndex }}
                  className="absolute flex items-center justify-center"
                >
                  {/* 3D Isometric Architectural Plate */}
                  <div
                    className="relative h-[146px] w-[146px] sm:h-[172px] sm:w-[172px]"
                    style={{
                      transform: "rotateX(58deg) rotateZ(-45deg)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 translate-x-[10px] translate-y-[10px] rounded-[26px] transition-all duration-300",
                        isCore
                          ? "bg-gradient-to-br from-[#F97316] to-[#C2410C] shadow-[0_14px_30px_rgba(234,124,36,0.42)]"
                          : "bg-[#D5D1C8] shadow-[0_18px_36px_rgba(15,23,42,0.14)]"
                      )}
                    />
                    <div
                      className={cn(
                        "absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[26px]",
                        isCore ? "bg-[#FB923C]" : "bg-[#E4E0D8]"
                      )}
                    />

                    {isCore && (
                      <>
                        <span className="absolute -bottom-[7px] left-7 h-[3px] w-4 rounded-full bg-slate-900/75" />
                        <span className="absolute -bottom-[7px] left-14 h-[3px] w-2 rounded-full bg-white/90" />
                        <span className="absolute -right-[7px] bottom-8 h-4 w-[3px] rounded-full bg-slate-900/75" />
                      </>
                    )}

                    <div
                      className={cn(
                        "relative flex h-full w-full items-center justify-center rounded-[26px] border p-2.5 transition-colors duration-300",
                        isCore
                          ? "border-orange-200 bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F3] to-[#FFECD8] shadow-[inset_0_2px_0_rgba(255,255,255,1)]"
                          : isTop
                            ? "border-white bg-gradient-to-br from-[#FFFFFF] to-[#F4F1EA] shadow-[inset_0_2px_0_rgba(255,255,255,1)]"
                            : "border-white/95 bg-gradient-to-br from-[#FCFBF8] to-[#EAE7DF] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
                      )}
                    >
                      <div
                        className={cn(
                          "relative flex h-full w-full items-center justify-center rounded-[18px] border",
                          isCore
                            ? "border-orange-200/75 bg-gradient-to-br from-[#FFFDFB] to-[#FFF2E4] shadow-[inset_0_2px_6px_rgba(234,124,36,0.1)]"
                            : "border-stone-300/50 bg-gradient-to-br from-[#F9F8F4] to-[#ECEAE3] shadow-[inset_0_2px_6px_rgba(15,23,42,0.05)]"
                        )}
                      >
                        {isTop ? (
                          <div className="grid grid-cols-2 gap-2.5 p-2">
                            <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md bg-gradient-to-br from-[#FB923C] to-[#EA7C24] shadow-[3px_4px_0_#c2410c,0_6px_12px_rgba(234,124,36,0.32)]" />
                            <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-tr-xl rounded-bl-xl rounded-tl-md rounded-br-md bg-gradient-to-br from-[#4ADE80] to-[#16A34A] shadow-[3px_4px_0_#15803d,0_6px_12px_rgba(22,163,74,0.28)]" />
                            <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-tr-xl rounded-bl-xl rounded-tl-md rounded-br-md bg-gradient-to-br from-[#4ADE80] to-[#16A34A] shadow-[3px_4px_0_#15803d,0_6px_12px_rgba(22,163,74,0.28)]" />
                            <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md bg-gradient-to-br from-[#FB923C] to-[#EA7C24] shadow-[3px_4px_0_#c2410c,0_6px_12px_rgba(234,124,36,0.32)]" />
                          </div>
                        ) : (
                          <>
                            {isCore && (
                              <span
                                className="h-10 w-10 rounded-full border border-orange-300/75"
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={cn(
                                "absolute bottom-2 right-2.5 font-mono text-[11px] font-bold tracking-widest transition-opacity duration-200",
                                isCore ? "text-[var(--brand-orange)]" : "text-slate-400",
                                expanded ? "opacity-95" : "opacity-0"
                              )}
                              style={{ transform: "rotateZ(45deg)" }}
                            >
                              {layer.num}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* Clean Vercel-Style Architectural Layer Callouts */}
        <div className="hidden sm:block pointer-events-none absolute inset-0 z-30">
          {STACK_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isLeft = step.side === "left";

            return (
              <motion.div
                key={step.num}
                initial={false}
                animate={{
                  opacity: expanded ? 1 : 0,
                  x: expanded ? 0 : isLeft ? -14 : 14,
                  scale: expanded ? 1 : 0.96,
                }}
                transition={
                  prefersReduced
                    ? { duration: 0.1 }
                    : {
                        duration: 0.25,
                        delay: expanded ? idx * 0.035 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                style={{ top: `${step.cardTopPercent}%` }}
                className={cn(
                  "absolute flex items-center gap-2.5",
                  isLeft ? "left-0 flex-row" : "right-0 flex-row-reverse",
                  expanded ? "pointer-events-auto" : "pointer-events-none"
                )}
              >
                <Link
                  href={step.href}
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "group w-[236px] lg:w-[258px] rounded-xl border px-3.5 py-2.5 backdrop-blur-md transition-all hover:-translate-y-0.5",
                    step.isMain
                      ? "border-orange-300/90 bg-white/95 shadow-[0_12px_28px_-12px_rgba(234,124,36,0.22)]"
                      : "border-stone-200/95 bg-white/95 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)] hover:border-stone-300"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-bold tracking-tight shrink-0",
                          step.isMain
                            ? "text-[var(--brand-orange)]"
                            : "text-slate-400"
                        )}
                      >
                        {step.num}
                      </span>
                      <span className="text-[13px] font-extrabold tracking-tight text-[#0F172A] group-hover:text-[var(--brand-orange)] transition-colors whitespace-nowrap">
                        {step.title[locale]}
                      </span>
                    </div>
                    {step.badge && (
                      <span className="shrink-0 rounded-md border border-orange-200 bg-orange-50 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#C2410C]">
                        {step.badge[locale]}
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    <span>{step.meta[locale]}</span>
                  </div>
                </Link>

                <div
                  className={cn(
                    "hidden md:flex items-center",
                    isLeft ? "flex-row" : "flex-row-reverse"
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "w-7 lg:w-10 border-t",
                      step.isMain ? "border-orange-400" : "border-stone-300"
                    )}
                  />
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-xs",
                      step.isMain ? "bg-[var(--brand-orange)]" : "bg-slate-400"
                    )}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Minimal Action Pill */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-1 inline-flex items-center gap-2 rounded-full border border-stone-300/85 bg-white/95 px-4 py-1.5 text-xs font-bold tracking-tight text-[#0F172A] shadow-2xs transition-colors hover:border-stone-400 hover:bg-white cursor-pointer"
      >
        <Layers className="h-3.5 w-3.5 text-slate-500" />
        <span>{hintText}</span>
      </button>

      {/* Mobile Compact Expanded List */}
      {expanded && (
        <div className="mt-4 grid w-full grid-cols-1 gap-2 sm:hidden">
          {STACK_STEPS.slice()
            .reverse()
            .map((step) => {
              const Icon = step.icon;
              return (
                <Link
                  key={step.num}
                  href={step.href}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                    step.isMain
                      ? "border-orange-300 bg-[#FFFDF9]"
                      : "border-stone-200 bg-white"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[11px] font-bold text-slate-400">
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold tracking-tight text-[#0F172A]">
                        {step.title[locale]}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {step.meta[locale]}
                      </div>
                    </div>
                  </div>
                  <Icon className="h-4 w-4 shrink-0 text-slate-500" />
                </Link>
              );
            })}
        </div>
      )}
    </div>
  );
}
