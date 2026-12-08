"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Compass,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import type { Locale } from "@/data/i18n/types";
import { cn } from "@/lib/utils";

interface SolutionStairCard {
  step: string;
  id: string;
  icon: typeof Compass;
  label: Record<Locale, string>;
  headline: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  href: string;
  cardClass: string;
  iconCircleClass: string;
  stairHeightClass: string;
}

const SECTION_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subheading: string;
    knowMore: string;
  }
> = {
  en: {
    eyebrow: "THE SOLUTION",
    heading: "One app. One verified gali. Every local need.",
    subheading:
      "Four layers, one local identity — social, discovery, commerce and business growth.",
    knowMore: "Know more",
  },
  hi: {
    eyebrow: "समाधान (THE SOLUTION)",
    heading: "एक ऐप। एक सत्यापित गली। हर स्थानीय ज़रूरत।",
    subheading:
      "चार परतें, एक स्थानीय पहचान — समाज, खोज, व्यापार और बिज़नेस ग्रोथ।",
    knowMore: "और जानें",
  },
  hinglish: {
    eyebrow: "THE SOLUTION",
    heading: "Ek app. Ek verified gali. Har local zaroorat.",
    subheading:
      "Four layers, one local identity — social, discovery, commerce aur business growth.",
    knowMore: "Know more",
  },
};

const SOLUTION_STAIRS: SolutionStairCard[] = [
  {
    step: "01",
    id: "discover",
    icon: Compass,
    label: {
      en: "Discover",
      hi: "खोजें (Discover)",
      hinglish: "Discover",
    },
    headline: {
      en: "What's happening around you, right now.",
      hi: "आपके आस-पास अभी क्या हो रहा है, तुरंत जानें।",
      hinglish: "Aapke aas-paas abhi kya ho raha hai.",
    },
    description: {
      en: "Find trusted kirana stores, verified electricians, local community posts, and upcoming mohalla events matched to your street.",
      hi: "अपनी ही गली और सोसाइटी से जुड़ी भरोसेमंद किराना दुकानें, सत्यापित कारीगर, स्थानीय पोस्ट और इवेंट्स देखें।",
      hinglish:
        "Apni gali ke paas ki trusted kirana shops, verified technicians, local posts aur mohalla events ek jagah paayein.",
    },
    highlights: {
      en: ["Geo-fenced feed", "Business discovery", "Events & alerts"],
      hi: ["मोहल्ला फ़ीड", "स्थानीय दुकान खोज", "इवेंट्स और अलर्ट"],
      hinglish: ["Geo-fenced feed", "Business discovery", "Events & alerts"],
    },
    href: "/solutions/residents",
    cardClass: "bg-[#16A34A]/92 text-white",
    iconCircleClass: "bg-[#0F172A] text-white",
    stairHeightClass: "lg:min-h-[325px] lg:mb-0",
  },
  {
    step: "02",
    id: "connect",
    icon: Users,
    label: {
      en: "Connect",
      hi: "जुड़ें (Connect)",
      hinglish: "Connect",
    },
    headline: {
      en: "The people and groups that make a gali a community.",
      hi: "वे लोग और समूह जो गली को एक सच्चा समुदाय बनाते हैं।",
      hinglish: "Woh log aur groups jo gali ko real community banate hain.",
    },
    description: {
      en: "Build real neighbourhood trust with verified flat-owner directories, interest clubs, secure 1:1 & society chat, RWA notices, and polls.",
      hi: "सत्यापित पड़ोसी नेटवर्क, कम्युनिटी ग्रुप्स, सुरक्षित 1:1 व सोसाइटी चैट, RWA नोटिस और मतदान के साथ जुड़ें।",
      hinglish:
        "Verified neighbour network, community groups, safe chat, RWA notices, visitor passes aur polls se hamesha connected rahein.",
    },
    highlights: {
      en: ["Neighbour graph", "Community groups", "Secure chat"],
      hi: ["पड़ोसी नेटवर्क", "कम्युनिटी ग्रुप्स", "सुरक्षित चैट"],
      hinglish: ["Neighbour graph", "Community groups", "Secure chat"],
    },
    href: "/solutions/societies",
    cardClass: "bg-[#0F172A]/92 text-white",
    iconCircleClass: "bg-[#EA7C24] text-white",
    stairHeightClass: "lg:min-h-[360px] lg:mb-0",
  },
  {
    step: "03",
    id: "transact",
    icon: ShoppingBag,
    label: {
      en: "Transact",
      hi: "लेन-देन (Transact)",
      hinglish: "Transact",
    },
    headline: {
      en: "Turn local intent into local commerce.",
      hi: "स्थानीय ज़रूरत को तुरंत सुरक्षित खरीदारी में बदलें।",
      hinglish: "Local zaroorat ko turant smooth shopping mein badlein.",
    },
    description: {
      en: "Order daily essentials from neighbourhood shops or book doorstep home repairs with fixed pricing, 4-digit Safety PIN, and easy digital or cash pay.",
      hi: "पास की दुकानों से रोज़मर्रा का सामान मंगवाएं या तय कीमत, 4-अंक सेफ़्टी PIN और आसान भुगतान से होम सर्विस बुक करें।",
      hinglish:
        "Aas-paas ki shops se saman mangwayein ya fixed price, 4-digit Safety PIN aur UPI/cash ke saath service book karein.",
    },
    highlights: {
      en: ["Marketplace", "Service booking", "UPI & Doorstep PIN"],
      hi: ["लोकल मार्केटप्लेस", "होम सर्विस बुकिंग", "UPI और सेफ़्टी PIN"],
      hinglish: ["Marketplace", "Service booking", "UPI & Doorstep PIN"],
    },
    href: "/solutions/service-partners",
    cardClass: "bg-[#EA7C24]/92 text-white",
    iconCircleClass: "bg-[#0F172A] text-white",
    stairHeightClass: "lg:min-h-[395px] lg:mb-0",
  },
  {
    step: "04",
    id: "grow",
    icon: TrendingUp,
    label: {
      en: "Grow",
      hi: "आगे बढ़ें (Grow)",
      hinglish: "Grow",
    },
    headline: {
      en: "Give every business a digital counter and a brain.",
      hi: "हर स्थानीय दुकान को डिजिटल काउंटर और स्मार्ट समझ दें।",
      hinglish: "Har business ko smart digital counter aur growth engine dein.",
    },
    description: {
      en: "Empower local shopkeepers and verified service pros with easy catalog tools, monthly promotional offers, customer leads, society access, and analytics.",
      hi: "स्थानीय दुकानदारों और कारीगरों को आसान कैटलॉग, मासिक ऑफ़र, सीधे ग्राहक ऑर्डर, सोसाइटी प्रवेश और कमाई रिपोर्ट से आगे बढ़ाएँ।",
      hinglish:
        "Local shopkeepers aur service experts ko easy catalog, monthly offers, leads, society access aur analytics ke saath grow karein.",
    },
    highlights: {
      en: ["Business dashboard", "Promotions & offers", "Insights & payouts"],
      hi: ["बिज़नेस डैशबोर्ड", "ऑफ़र और प्रचार", "इनसाइट्स और कमाई"],
      hinglish: ["Business dashboard", "Promotions & offers", "Insights & payouts"],
    },
    href: "/solutions/businesses",
    cardClass: "bg-[#065F46]/92 text-white",
    iconCircleClass: "bg-[#F59E0B] text-[#0F172A]",
    stairHeightClass: "lg:min-h-[430px] lg:mb-0",
  },
];

export function HomeWorkflowSection() {
  const { locale } = useLanguage();
  const copy = SECTION_COPY[locale];

  return (
    <section
      id="solutions"
      className="relative overflow-hidden py-7 lg:py-8 bg-[#F5F3EE] border-b border-stone-200/80"
    >
      <SectionBackdrop variant="contour" />

      {/* Soft Ambient Orbs for Enterprise Glassmorphism Refraction */}
      <div
        className="pointer-events-none absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 left-[42%] h-72 w-72 rounded-full bg-orange-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-[6%] h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Compact Header so Section Fits Cleanly Inside One Viewport */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-3xl lg:text-[36px] lg:leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-1.5 mx-auto max-w-2xl text-xs font-medium leading-relaxed text-[var(--subheading-color)] sm:text-sm">
            {copy.subheading}
          </p>
        </div>

        {/* Ascending Staircase 4-Box Glassmorphic Grid (Flush Equal Bottom Baseline) */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-5">
          {SOLUTION_STAIRS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/25 p-4 sm:p-5 backdrop-blur-xl ring-1 ring-inset ring-white/20 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.34),inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-4px_0_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/40",
                  card.cardClass,
                  card.stairHeightClass
                )}
              >
                {/* Enterprise Specular Glass Sheen */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/22 via-white/5 to-black/15"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-white/12 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                {/* Top Icon Circle + Frosted Step Pill */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full shadow-lg ring-4 ring-white/15 transition-transform duration-300 group-hover:scale-105",
                        card.iconCircleClass
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-widest text-white/95 backdrop-blur-md">
                      {card.step}
                    </span>
                  </div>

                  {/* Card Title & Concise Headline */}
                  <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-white">
                    {card.label[locale]}
                  </h3>
                  <p className="mt-1 text-xs font-bold leading-snug text-white/95">
                    {card.headline[locale]}
                  </p>

                  {/* Description */}
                  <p className="mt-2 text-[12.5px] leading-snug text-white/85">
                    {card.description[locale]}
                  </p>

                  {/* Clean Check Items */}
                  <ul className="mt-2.5 space-y-1">
                    {card.highlights[locale].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1.5 text-[11.5px] font-semibold text-white/95"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-white" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clean White Glass-Backed Pill Button */}
                <div className="relative z-10 mt-4 pt-1">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold tracking-tight text-[#0F172A] shadow-[0_8px_20px_-6px_rgba(15,23,42,0.3)] backdrop-blur-sm transition-all hover:scale-[1.03] hover:bg-white"
                  >
                    <span>{copy.knowMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
