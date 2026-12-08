"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wrench,
  Store,
  Building2,
  MessageSquare,
  Newspaper,
  Calendar,
  Car,
  MoreHorizontal,
  Heart,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { ModuleVectorArt } from "./ModuleVectorArt";
import { cn } from "@/lib/utils";
import type { Locale } from "@/data/i18n/types";

interface WorkflowBox {
  id: string;
  icon: typeof Wrench;
  screen: string;
  href: string;
  label: Record<Locale, string>;
  cardTitle: Record<Locale, string>;
  cardMeta: Record<Locale, string>;
  cardStatus: Record<Locale, string>;
}

const SECTION_HEADING: Record<
  Locale,
  { prefix: string; suffix: string; explore: string }
> = {
  en: {
    prefix: "Built For Neighbourhoods",
    suffix: "Across India",
    explore: "Explore workflow",
  },
  hi: {
    prefix: "भारत के हर मोहल्ले",
    suffix: "के लिए बना",
    explore: "वर्कफ़्लो देखें",
  },
  hinglish: {
    prefix: "Built For Neighbourhoods",
    suffix: "Across India",
    explore: "Workflow dekhein",
  },
};

const WORKFLOW_BOXES: WorkflowBox[] = [
  {
    id: "services",
    icon: Wrench,
    screen: "/images/hero-reel/screen-2-services.jpg",
    href: "/solutions/service-partners",
    label: {
      en: "Home Services",
      hi: "होम सर्विसेज़",
      hinglish: "Home Services",
    },
    cardTitle: {
      en: "Book Trusted Home Services",
      hi: "भरोसेमंद होम सर्विस बुकिंग",
      hinglish: "Book Trusted Home Services",
    },
    cardMeta: {
      en: "Verified pros · 4-digit Safety PIN",
      hi: "सत्यापित प्रोफेशनल्स · 4-अंक सेफ़्टी PIN",
      hinglish: "Verified pros · 4-digit Safety PIN",
    },
    cardStatus: {
      en: "135+ Services",
      hi: "135+ सेवाएँ",
      hinglish: "135+ Services",
    },
  },
  {
    id: "business",
    icon: Store,
    screen: "/images/hero-reel/screen-3-shops.jpg",
    href: "/solutions/businesses",
    label: {
      en: "Local Business",
      hi: "लोकल बिज़नेस",
      hinglish: "Local Business",
    },
    cardTitle: {
      en: "Pawan Kirana Store · ₹639",
      hi: "पवन किराना स्टोर · ₹639",
      hinglish: "Pawan Kirana Store · ₹639",
    },
    cardMeta: {
      en: "Nearby shops · Live stock & offers",
      hi: "पास की दुकानें · लाइव स्टॉक और ऑफ़र",
      hinglish: "Nearby shops · Live stock & offers",
    },
    cardStatus: {
      en: "Out for Delivery",
      hi: "डिलीवरी के लिए निकला",
      hinglish: "Out for Delivery",
    },
  },
  {
    id: "society",
    icon: Building2,
    screen: "/images/hero-reel/screen-4-society.png",
    href: "/solutions/societies",
    label: {
      en: "Society Ops",
      hi: "सोसाइटी प्रबंधन",
      hinglish: "Society Ops",
    },
    cardTitle: {
      en: "Security & RWA Desk",
      hi: "सुरक्षा और RWA डेस्क",
      hinglish: "Security & RWA Desk",
    },
    cardMeta: {
      en: "Visitors, guards, notices & polls",
      hi: "विज़िटर, गार्ड, नोटिस और पोल",
      hinglish: "Visitors, guards, notices & polls",
    },
    cardStatus: {
      en: "Live Gate Sync",
      hi: "लाइव गेट सिंक",
      hinglish: "Live Gate Sync",
    },
  },
  {
    id: "chat",
    icon: MessageSquare,
    screen: "/images/hero-reel/screen-5-chats.png",
    href: "/platform",
    label: {
      en: "Neighbour Chat",
      hi: "नेबर चैट",
      hinglish: "Neighbour Chat",
    },
    cardTitle: {
      en: "1:1 & Society Group Chat",
      hi: "1:1 और सोसाइटी ग्रुप चैट",
      hinglish: "1:1 & Society Group Chat",
    },
    cardMeta: {
      en: "Direct messaging, clubs & media",
      hi: "सीधा संवाद, क्लब और मीडिया शेयर",
      hinglish: "Direct messaging, clubs & media",
    },
    cardStatus: {
      en: "Real-Time",
      hi: "रीयल-टाइम",
      hinglish: "Real-Time",
    },
  },
  {
    id: "feed",
    icon: Newspaper,
    screen: "/images/app-screens/screen-feed.jpg",
    href: "/how-it-works",
    label: {
      en: "Mohalla Feed",
      hi: "मोहल्ला फ़ीड",
      hinglish: "Mohalla Feed",
    },
    cardTitle: {
      en: "Hyperlocal Neighbourhood Feed",
      hi: "हाइपरलोकल मोहल्ला फ़ीड",
      hinglish: "Hyperlocal Neighbourhood Feed",
    },
    cardMeta: {
      en: "Local posts, alerts & updates",
      hi: "स्थानीय पोस्ट, अलर्ट और अपडेट",
      hinglish: "Local posts, alerts & updates",
    },
    cardStatus: {
      en: "Pin-Matched",
      hi: "पिन-मैच्ड",
      hinglish: "Pin-Matched",
    },
  },
  {
    id: "events",
    icon: Calendar,
    screen: "/images/app-screens/screen-events.png",
    href: "/solutions/residents",
    label: {
      en: "Events & RSVPs",
      hi: "इवेंट्स और RSVP",
      hinglish: "Events & RSVPs",
    },
    cardTitle: {
      en: "Community Events & Clubs",
      hi: "कम्युनिटी इवेंट्स और क्लब",
      hinglish: "Community Events & Clubs",
    },
    cardMeta: {
      en: "1-tap RSVP & participant list",
      hi: "1-टैप RSVP और प्रतिभागी सूची",
      hinglish: "1-tap RSVP & participant list",
    },
    cardStatus: {
      en: "6 Upcoming",
      hi: "6 आगामी",
      hinglish: "6 Upcoming",
    },
  },
  {
    id: "parking",
    icon: Car,
    screen: "/images/app-screens/screen-parking.png",
    href: "/solutions/societies",
    label: {
      en: "Smart Parking",
      hi: "स्मार्ट पार्किंग",
      hinglish: "Smart Parking",
    },
    cardTitle: {
      en: "Parking & Vehicle Registry",
      hi: "पार्किंग और वाहन रजिस्ट्री",
      hinglish: "Parking & Vehicle Registry",
    },
    cardMeta: {
      en: "Resident bays & guest slot passes",
      hi: "निवासी और गेस्ट पार्किंग स्लॉट",
      hinglish: "Resident bays & guest slot passes",
    },
    cardStatus: {
      en: "Slot Grid",
      hi: "स्लॉट ग्रिड",
      hinglish: "Slot Grid",
    },
  },
  {
    id: "more",
    icon: MoreHorizontal,
    screen: "/images/app-screens/screen-create-post.jpg",
    href: "/platform",
    label: {
      en: "& Many More",
      hi: "और भी बहुत कुछ",
      hinglish: "& Many More",
    },
    cardTitle: {
      en: "Explore Everything on SmartGali",
      hi: "SmartGali पर सब कुछ देखें",
      hinglish: "Explore Everything on SmartGali",
    },
    cardMeta: {
      en: "Polls, helpdesk, documents & billing",
      hi: "पोल, हेल्पडेस्क, डॉक्यूमेंट्स और बिलिंग",
      hinglish: "Polls, helpdesk, documents & billing",
    },
    cardStatus: {
      en: "Unified App",
      hi: "एकल ऐप",
      hinglish: "Unified App",
    },
  },
];

export function ProblemSolutionSection() {
  const { locale } = useLanguage();
  const heading = SECTION_HEADING[locale];
  const [activeId, setActiveId] = useState<string>("business");

  const activeBox =
    WORKFLOW_BOXES.find((b) => b.id === activeId) || WORKFLOW_BOXES[1];
  const ActiveIcon = activeBox.icon;

  return (
    <section
      id="modules"
      className="relative overflow-hidden pt-14 pb-10 lg:pt-16 lg:pb-14 bg-[#FDFCFA] border-b border-stone-200/80"
    >
      <SectionBackdrop variant="organic" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Side: Presenter Cutout + SmartGali Phone + Pop-out Highlight Card (Justdial Flow) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex h-[370px] sm:h-[420px] max-w-[460px] items-end justify-center">
              {/* SmartGali Mobile Screen (uses phone frame inside the screenshot directly, no double bezel) */}
              <div className="relative z-0 ml-20 sm:ml-28 flex h-[365px] sm:h-[410px] items-end justify-center">
                <Image
                  src={activeBox.screen}
                  alt={activeBox.cardTitle[locale]}
                  width={360}
                  height={740}
                  className="h-full w-auto object-contain mix-blend-multiply drop-shadow-xl"
                />
              </div>

              {/* Pointing Presenter Cutout on Left */}
              <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[310px] w-[210px] sm:h-[355px] sm:w-[245px]">
                <Image
                  src="/images/problem-solution/presenter-cutout.png"
                  alt="SmartGali neighbourhood presenter pointing to app"
                  fill
                  sizes="(max-width: 640px) 210px, 245px"
                  className="object-contain object-bottom drop-shadow-xl"
                />
              </div>

              {/* Pop-out Highlight Card (Dashed SmartGali Orange Border) */}
              <div className="absolute right-0 sm:-right-2 top-1/2 -translate-y-1/2 z-20 w-[235px] sm:w-[255px] rounded-2xl border-2 border-dashed border-[var(--brand-orange)] bg-white p-3.5 shadow-2xl">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[var(--brand-orange)]">
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug text-[var(--heading-color)]">
                      {activeBox.cardTitle[locale]}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[var(--subheading-color)]">
                      {activeBox.cardMeta[locale]}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--btn-primary-bg)] px-2.5 py-1 text-[10px] font-semibold text-[var(--btn-primary-text)]">
                    <PhoneCall className="h-3 w-3" />
                    {activeBox.cardStatus[locale]}
                  </span>
                  <Link
                    href={activeBox.href}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-[var(--brand-green)] hover:bg-emerald-100 transition-colors"
                  >
                    <span>{heading.explore}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Clean Heading + 4x2 Interactive Workflow Icon Boxes */}
          <div className="lg:col-span-7 space-y-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-3xl lg:text-[36px] leading-[1.12] flex flex-wrap items-center gap-2.5">
              <span>{heading.prefix}</span>
              <Heart
                className="h-6 w-6 fill-[var(--brand-orange)] text-[var(--brand-orange)] shrink-0"
                aria-hidden="true"
              />
              <span>{heading.suffix}</span>
            </h2>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {WORKFLOW_BOXES.map((box) => {
                const isActive = box.id === activeBox.id;
                return (
                  <button
                    key={box.id}
                    type="button"
                    onClick={() => setActiveId(box.id)}
                    className={cn(
                      "group flex flex-col items-center justify-center rounded-2xl border bg-white px-3 py-4 text-center transition-all",
                      isActive
                        ? "border-[var(--brand-orange)] bg-orange-50/30 ring-2 ring-orange-500/15 shadow-md -translate-y-0.5"
                        : "border-slate-200 shadow-2xs hover:border-emerald-300 hover:shadow-md hover:-translate-y-0.5"
                    )}
                  >
                    <ModuleVectorArt
                      id={box.id}
                      isActive={isActive}
                      className="h-16 w-20 transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="mt-2.5 text-xs font-semibold tracking-tight text-[var(--heading-color)]">
                      {box.label[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
