"use client";

import { useState } from "react";
import { ArrowRight, ArrowUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import type { Locale } from "@/data/i18n/types";
import { cn } from "@/lib/utils";

interface MatrixNode {
  id: string;
  name: string;
  sublabel?: Record<Locale, string>;
  x: number; // percentage 0..100
  y: number; // percentage 0..100 (0 = top)
  color: string;
  isSmartGali?: boolean;
  summary: Record<Locale, string>;
}

interface WinPoint {
  num: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

const SECTION_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subheading: string;
    yAxis: string;
    xAxis: string;
    qTopLeft: string;
    qBottomLeft: string;
    qBottomRight: string;
    qTopRight: string;
    whyWinsHeading: string;
    moatLabel: string;
    moatText: string;
    cta: string;
  }
> = {
  en: {
    eyebrow: "WHY SMARTGALI SUCCEEDS",
    heading: "Everyone owns a slice. No one owns the gali.",
    subheading:
      "Social apps lack local transactions. Delivery apps lack verified community trust.",
    yAxis: "HIGH LOCAL RELEVANCE",
    xAxis: "TRANSACTION & WORKFLOW DEPTH",
    qTopLeft: "Social, no transactions",
    qBottomLeft: "Discovery, no community",
    qBottomRight: "Transactions, no local identity",
    qTopRight: "THE SMARTGALI SPACE",
    whyWinsHeading: "WHY SMARTGALI SUCCEEDS",
    moatLabel: "THE MOAT",
    moatText:
      "Every resident approval, kirana order, and verified service visit strengthens the local network. Features can be copied — real street-level density and trust cannot.",
    cta: "See full platform overview",
  },
  hi: {
    eyebrow: "SMARTGALI क्यों सफल है",
    heading: "हर किसी के पास एक हिस्सा है। पूरी गली किसी के पास नहीं।",
    subheading:
      "सोशल ऐप्स में स्थानीय लेन-देन नहीं हैं। डिलीवरी ऐप्स में मोहल्ले का सत्यापित भरोसा नहीं है।",
    yAxis: "उच्च स्थानीय प्रासंगिकता",
    xAxis: "लेन-देन और कार्यक्षमता की गहराई",
    qTopLeft: "सोशल, बिना लेन-देन",
    qBottomLeft: "खोज, बिना कम्युनिटी",
    qBottomRight: "लेन-देन, बिना स्थानीय पहचान",
    qTopRight: "SMARTGALI का अनूठा स्थान",
    whyWinsHeading: "SMARTGALI की जीत के 3 कारण",
    moatLabel: "हमारी असली ताकत (THE MOAT)",
    moatText:
      "हर निवासी, किराना ऑर्डर और सत्यापित होम विज़िट आपके मोहल्ले के नेटवर्क को मज़बूत बनाती है। फ़ीचर नकल हो सकते हैं — पर असली गली-स्तर का भरोसा नहीं।",
    cta: "पूरा प्लेटफ़ॉर्म देखें",
  },
  hinglish: {
    eyebrow: "WHY SMARTGALI SUCCEEDS",
    heading: "Sabke paas ek hissa hai. Poori gali kisi ke paas nahi.",
    subheading:
      "Social apps mein local transactions nahi hain. Delivery apps mein verified mohalla trust nahi hai.",
    yAxis: "HIGH LOCAL RELEVANCE",
    xAxis: "TRANSACTION & WORKFLOW DEPTH",
    qTopLeft: "Social, no transactions",
    qBottomLeft: "Discovery, no community",
    qBottomRight: "Transactions, no local identity",
    qTopRight: "THE SMARTGALI SPACE",
    whyWinsHeading: "WHY SMARTGALI SUCCEEDS",
    moatLabel: "THE MOAT",
    moatText:
      "Har resident approval, kirana order aur verified service visit local network ko aur strong banata hai. Features copy ho sakte hain — real street-level density aur bharosa nahi.",
    cta: "See full platform overview",
  },
};

const MATRIX_NODES: MatrixNode[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    x: 19,
    y: 22,
    color: "#22C55E",
    summary: {
      en: "High group activity, but important notices get buried with no inventory, service PIN, or gate tracking.",
      hi: "चैट तो सक्रिय है, पर ज़रूरी नोटिस खो जाते हैं और दुकान, सर्विस PIN या गेट ट्रैकिंग की सुविधा नहीं है।",
      hinglish:
        "Group chat active hai, par notices kho jaate hain aur shop orders, Safety PIN ya gate tracking nahi hai.",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    x: 34,
    y: 38,
    color: "#EC4899",
    summary: {
      en: "Great for reels and broadcast discovery, not built for verified flats, home repairs, or kirana delivery.",
      hi: "रील्स के लिए अच्छा है, पर सत्यापित सोसाइटी, होम रिपेयर या किराना ऑर्डर के लिए नहीं बना।",
      hinglish:
        "Reels discovery ke liye sahi hai, par verified flats, home repairs ya kirana ordering ke liye nahi.",
    },
  },
  {
    id: "justdial",
    name: "Justdial",
    x: 50,
    y: 53,
    color: "#2563EB",
    summary: {
      en: "Static phone directory with unverified leads, missing real-time chat, doorstep PIN, and community loops.",
      hi: "केवल नंबर की सूची है; इसमें लाइव चैट, डोरस्टेप PIN और सोसाइटी कम्युनिटी की सुविधा नहीं है।",
      hinglish:
        "Sirf contact listing milti hai; live chat, 4-digit doorstep PIN aur community loop missing hai.",
    },
  },
  {
    id: "delivery",
    name: "Food & Quick Delivery Apps",
    x: 68,
    y: 70,
    color: "#F97316",
    summary: {
      en: "Fast checkout transactions, but anonymous warehouses and gig feeds with zero neighbourhood or RWA trust.",
      hi: "तेज़ ऑर्डर तो हैं, पर इनमें आपके मोहल्ले की पहचान, पड़ोसी संवाद या RWA सुरक्षा नहीं है।",
      hinglish:
        "Checkout fast hai, par warehouse-only delivery mein local padosi trust aur society identity nahi hoti.",
    },
  },
  {
    id: "urban",
    name: "On-Demand Service Apps",
    x: 84,
    y: 83,
    color: "#0F766E",
    summary: {
      en: "Standardized bookings, but high commissions and isolated visits disconnected from local shops & societies.",
      hi: "बुकिंग सुविधा है, पर स्थानीय दुकानदारों और सोसाइटी गेट के साथ कोई सीधा जुड़ाव नहीं है।",
      hinglish:
        "Bookings milti hain, par high commission aur local dukaanon ya society security se koi link nahi.",
    },
  },
  {
    id: "smartgali",
    name: "SmartGali",
    sublabel: {
      en: "All 4 Layers Unified",
      hi: "चारों लेयर एक साथ",
      hinglish: "All 4 Layers Unified",
    },
    x: 82,
    y: 23,
    color: "#EA7C24",
    isSmartGali: true,
    summary: {
      en: "Unites geo-fenced mohalla feed, verified local shops & 4-digit PIN home services, real-time chat, and RWA gate/parking security in one app.",
      hi: "मोहल्ला फ़ीड, स्थानीय दुकानें, 4-अंक सेफ़्टी PIN होम सर्विस, रीयल-टाइम चैट और गेट/पार्किंग सुरक्षा को एक ऐप में जोड़ता है।",
      hinglish:
        "Geo-fenced feed, local kirana shops, 4-digit Safety PIN services, real-time chat aur society gate/parking security ek hi app mein.",
    },
  },
];

const WIN_POINTS: WinPoint[] = [
  {
    num: "01",
    title: {
      en: "Verified Locality & 4-Digit Safety Trust",
      hi: "सत्यापित मोहल्ला और 4-अंक सेफ़्टी भरोसा",
      hinglish: "Verified Locality & 4-Digit Safety Trust",
    },
    detail: {
      en: "OTP-verified residents, multi-step partner & business KYC checks, RWA society access approvals, and mandatory 4-digit doorstep Safety PINs.",
      hi: "OTP-सत्यापित निवासी, पार्टनर और बिज़नेस KYC जांच, RWA प्रवेश अनुमति और हर होम विज़िट पर अनिवार्य 4-अंक सेफ़्टी PIN।",
      hinglish:
        "OTP-verified residents, multi-step business & partner KYC, RWA access approvals aur har visit par 4-digit doorstep Safety PIN.",
    },
  },
  {
    num: "02",
    title: {
      en: "Social, Commerce & Society in One Daily Loop",
      hi: "सोशल, कॉमर्स और सोसाइटी एक ही दैनिक लूप में",
      hinglish: "Social, Commerce & Society in One Daily Loop",
    },
    detail: {
      en: "Daily mohalla feeds, polls, and 1:1 chats keep users active — naturally converting everyday intent into kirana orders, bookings, and gate approvals.",
      hi: "दैनिक मोहल्ला फ़ीड, पोल और चैट से जुड़ाव बना रहता है — जो हर ज़रूरत को सीधे दुकान ऑर्डर, सर्विस बुकिंग और गेट पास से जोड़ता है।",
      hinglish:
        "Rozana feed, polls aur chat residents ko active rakhte hain — jo seedhe local orders, service bookings aur gate passes mein badalta hai.",
    },
  },
  {
    num: "03",
    title: {
      en: "Street-Level Storefront & Helper Engine",
      hi: "गली-स्तर डिजिटल दुकान और सेवा इंजन",
      hinglish: "Street-Level Storefront & Helper Engine",
    },
    detail: {
      en: "Pin-matched radius search, live stock variants, monthly offers, enquiry leads, and visual parking & guard rosters built specifically for Indian neighbourhoods.",
      hi: "पिन-मैच्ड दायरा, लाइव स्टॉक वेरिएंट, मासिक ऑफ़र, सीधे ग्राहक लीड्स और भारतीय सोसाइटियों के लिए गेट व पार्किंग ग्रिड।",
      hinglish:
        "Pin-matched delivery radius, live inventory variants, monthly offers, direct enquiries aur visual parking & guard rosters built for India.",
    },
  },
];

export function WhySmartGaliWinsSection() {
  const { locale } = useLanguage();
  const copy = SECTION_COPY[locale];
  const [selectedNodeId, setSelectedNodeId] = useState<string>("smartgali");

  const activeNode =
    MATRIX_NODES.find((n) => n.id === selectedNodeId) || MATRIX_NODES[5];

  return (
    <section
      id="advantage"
      className="relative overflow-hidden pt-6 pb-14 lg:pt-7 lg:pb-16 bg-[#F7F5F0] border-b border-stone-200/80"
    >
      <SectionBackdrop variant="skyline" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Uniform Solid Black Heading Rule */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-3xl lg:text-[36px] lg:leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-1.5 text-xs font-medium text-[var(--subheading-color)] sm:text-sm">
            {copy.subheading}
          </p>
        </div>

        {/* Split Enterprise Positioning Matrix (Left) + Structured Cards & Moat (Right) */}
        <div className="mt-4 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left: High-Precision 2x2 Competitive Matrix Card */}
          <div className="clay-card lg:col-span-7 flex flex-col justify-between rounded-[26px] p-4 sm:p-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                  <span>{copy.yAxis}</span>
                  <ArrowUp className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Interactive Comparison
                </span>
              </div>

              {/* Precision Matrix Plot */}
              <div className="relative h-[195px] sm:h-[215px] w-full rounded-tr-xl border-l-2 border-b-2 border-[#0F172A] bg-slate-50/40">
                {/* Top-Right Highlighted White Space Quadrant */}
                <div
                  className="absolute right-0 top-0 h-1/2 w-1/2 rounded-tr-xl border-l border-b border-dashed border-orange-300/90 bg-gradient-to-tr from-orange-50/90 via-orange-100/50 to-emerald-50/60"
                  aria-hidden="true"
                />

                {/* Dashed Crosshair Axes */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-slate-300"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 border-l border-dashed border-slate-300"
                  aria-hidden="true"
                />

                {/* Subtle Bottom Quadrant Neutral Tint */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-slate-100/50"
                  aria-hidden="true"
                />

                {/* Corner Quadrant Captions */}
                <span className="pointer-events-none absolute left-3 top-2 text-[10px] font-semibold text-slate-400">
                  {copy.qTopLeft}
                </span>
                <span className="pointer-events-none absolute right-3 top-2 text-[10px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                  {copy.qTopRight}
                </span>
                <span className="pointer-events-none absolute left-3 bottom-2 text-[10px] font-semibold text-slate-400">
                  {copy.qBottomLeft}
                </span>
                <span className="pointer-events-none absolute right-3 bottom-2 text-[10px] font-semibold text-slate-400">
                  {copy.qBottomRight}
                </span>

                {/* Interactive Competitor + SmartGali Target Nodes */}
                {MATRIX_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                      }}
                      className={cn(
                        "group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none transition-transform duration-200",
                        isSelected ? "z-30 scale-105" : "z-20 hover:scale-105"
                      )}
                    >
                      {node.isSmartGali ? (
                        <div className="flex items-center gap-2">
                          <div className="text-right leading-tight">
                            <div className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                              {node.name}
                            </div>
                            {node.sublabel && (
                              <div className="text-[10px] font-bold text-[#C2410C]">
                                {node.sublabel[locale]}
                              </div>
                            )}
                          </div>
                          <span
                            className={cn(
                              "relative flex h-9 w-9 items-center justify-center rounded-full border-2 bg-orange-100/80 shadow-md transition-all",
                              isSelected
                                ? "border-[var(--brand-orange)] ring-4 ring-orange-500/20"
                                : "border-[var(--brand-orange)]/70"
                            )}
                          >
                            <span className="h-5 w-5 rounded-full bg-[var(--brand-orange)] shadow-[0_0_12px_rgba(234,124,36,0.65)]" />
                          </span>
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 transition-all",
                            isSelected
                              ? "border-2 border-[#0F172A] shadow-sm ring-2 ring-[#0F172A]/10"
                              : "border border-slate-200 shadow-2xs hover:border-slate-400"
                          )}
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: node.color }}
                          />
                          <span
                            className={cn(
                              "text-[10px] sm:text-[11px] font-bold whitespace-nowrap transition-colors",
                              isSelected ? "text-[#0F172A]" : "text-slate-700"
                            )}
                          >
                            {node.name}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                <span>{copy.xAxis}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--brand-green)]" />
              </div>
            </div>

            {/* Enterprise Left-Border Highlight Insight Bar */}
            <div
              className="mt-2.5 flex items-start gap-3 rounded-xl border border-slate-200 border-l-4 bg-slate-50/90 px-3 py-2 transition-colors"
              style={{ borderLeftColor: activeNode.color }}
            >
              <div className="text-[11px] sm:text-xs leading-snug text-slate-700">
                <span className="font-extrabold text-[#0F172A]">
                  {activeNode.name}:{" "}
                </span>
                <span>{activeNode.summary[locale]}</span>
              </div>
            </div>
          </div>

          {/* Right: 3 Structured Enterprise Advantage Cards + Obsidian THE MOAT Callout */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--brand-orange)]">
                  {copy.whyWinsHeading}
                </span>
                <span className="font-mono text-[10px] font-bold text-slate-400">
                  3 CORE PILLARS
                </span>
              </div>

              {WIN_POINTS.map((point) => (
                <article
                  key={point.num}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-2xs transition-colors hover:border-emerald-300"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 font-mono text-[10px] font-extrabold text-[var(--brand-green)]">
                    {point.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold tracking-tight text-[#0F172A]">
                      {point.title[locale]}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                      {point.detail[locale]}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Sleek Executive Navy + Brand Orange THE MOAT Box */}
            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-[#0F172A] via-[#131D31] to-[#1A253B] p-3.5 sm:p-4 text-white shadow-lg">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--brand-orange)]/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--brand-orange)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {copy.moatLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug text-slate-100">
                  {copy.moatText}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2">
                  <Link
                    href="/platform"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-tight text-white hover:text-[var(--brand-orange)] transition-colors"
                  >
                    <span>{copy.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
