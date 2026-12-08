"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { cn } from "@/lib/utils";
import type { Locale } from "@/data/i18n/types";

interface RealScreenItem {
  id: string;
  src: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

const APP_GALLERY_COPY: Record<
  Locale,
  {
    heading: string;
    subheading: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat3Val: string;
    stat3Label: string;
  }
> = {
  en: {
    heading: "Your Entire Neighbourhood in One App",
    subheading:
      "Home, Services, Local Shops, Society, Chats, Feed, Parking & Events — swipe or click to explore.",
    stat1Val: "Pin-Matched",
    stat1Label: "Local shops, services & mohalla feed",
    stat2Val: "1 Unified App",
    stat3Val: "Verified & Safe",
    stat3Label: "4-digit doorstep PIN & live gate alerts",
  },
  hi: {
    heading: "आपका पूरा मोहल्ला एक ही ऐप में",
    subheading:
      "होम, सेवाएँ, लोकल दुकानें, सोसाइटी, चैट, फ़ीड, पार्किंग और इवेंट्स — देखने के लिए स्वाइप या क्लिक करें।",
    stat1Val: "पिन-मैच्ड",
    stat1Label: "पास की दुकानें, सेवाएँ और मोहल्ला फ़ीड",
    stat2Val: "1 एकीकृत ऐप",
    stat3Val: "सत्यापित व सुरक्षित",
    stat3Label: "4-अंक डोरस्टेप PIN व लाइव गेट अलर्ट",
  },
  hinglish: {
    heading: "Aapka Poora Mohalla Ek Hi App Mein",
    subheading:
      "Home, Services, Local Shops, Society, Chats, Feed, Parking & Events — swipe ya click karke dekhein.",
    stat1Val: "Pin-Matched",
    stat1Label: "Local shops, services & mohalla feed",
    stat2Val: "1 Unified App",
    stat3Val: "Verified & Safe",
    stat3Label: "4-digit doorstep PIN & live gate alerts",
  },
};

const ALL_SCREENS: RealScreenItem[] = [
  {
    id: "home",
    src: "/images/hero-reel/screen-1-home.jpg",
    title: { en: "Home Dashboard", hi: "होम डैशबोर्ड", hinglish: "Home Dashboard" },
    subtitle: {
      en: "Live orders, offers & quick hub",
      hi: "लाइव ऑर्डर, ऑफ़र और त्वरित हब",
      hinglish: "Live orders, offers & quick hub",
    },
  },
  {
    id: "services",
    src: "/images/hero-reel/screen-2-services.jpg",
    title: { en: "Home Services", hi: "होम सर्विसेज़", hinglish: "Home Services" },
    subtitle: {
      en: "Verified pros & booking tracker",
      hi: "सत्यापित प्रोफेशनल्स और बुकिंग",
      hinglish: "Verified pros & booking tracker",
    },
  },
  {
    id: "business",
    src: "/images/hero-reel/screen-3-shops.jpg",
    title: { en: "Local Business", hi: "लोकल बिज़नेस", hinglish: "Local Business" },
    subtitle: {
      en: "Nearby shops, pickup & delivery",
      hi: "पास की दुकानें, पिकअप व डिलीवरी",
      hinglish: "Nearby shops, pickup & delivery",
    },
  },
  {
    id: "society",
    src: "/images/hero-reel/screen-4-society.png",
    title: { en: "Society & RWA", hi: "सोसाइटी और RWA", hinglish: "Society & RWA" },
    subtitle: {
      en: "Guards, committees & complaints",
      hi: "गार्ड, कमिटी और शिकायत डेस्क",
      hinglish: "Guards, committees & complaints",
    },
  },
  {
    id: "chats",
    src: "/images/hero-reel/screen-5-chats.png",
    title: { en: "Neighbour Chats", hi: "नेबर चैट्स", hinglish: "Neighbour Chats" },
    subtitle: {
      en: "1:1 & society group messaging",
      hi: "1:1 और सोसाइटी ग्रुप चैट",
      hinglish: "1:1 & society group messaging",
    },
  },
  {
    id: "signin",
    src: "/images/app-screens/screen-signin.png",
    title: { en: "Quick Sign In", hi: "आसान साइन इन", hinglish: "Quick Sign In" },
    subtitle: {
      en: "Mobile, Google, Apple & Guest",
      hi: "मोबाइल, Google, Apple व गेस्ट",
      hinglish: "Mobile, Google, Apple & Guest",
    },
  },
  {
    id: "feed",
    src: "/images/app-screens/screen-feed.jpg",
    title: {
      en: "Neighbourhood Feed",
      hi: "मोहल्ला फ़ीड",
      hinglish: "Neighbourhood Feed",
    },
    subtitle: {
      en: "Local videos, posts, likes & saves",
      hi: "लोकल वीडियो, पोस्ट और सेव",
      hinglish: "Local videos, posts, likes & saves",
    },
  },
  {
    id: "create-post",
    src: "/images/app-screens/screen-create-post.jpg",
    title: {
      en: "Create Post System",
      hi: "पोस्ट क्रिएशन सिस्टम",
      hinglish: "Create Post System",
    },
    subtitle: {
      en: "Share photos, videos & updates",
      hi: "फ़ोटो, वीडियो व अपडेट साझा करें",
      hinglish: "Photos, videos & updates share karein",
    },
  },
  {
    id: "parking",
    src: "/images/app-screens/screen-parking.png",
    title: {
      en: "Parking Committee",
      hi: "पार्किंग कमिटी",
      hinglish: "Parking Committee",
    },
    subtitle: {
      en: "Available slots, EV bays & vehicles",
      hi: "खाली स्लॉट, EV बे और वाहन सूची",
      hinglish: "Available slots, EV bays & vehicles",
    },
  },
  {
    id: "events",
    src: "/images/app-screens/screen-events.png",
    title: {
      en: "Community Events",
      hi: "कम्युनिटी इवेंट्स",
      hinglish: "Community Events",
    },
    subtitle: {
      en: "Upcoming meetups & 1-tap RSVPs",
      hi: "आगामी कार्यक्रम और 1-टैप RSVP",
      hinglish: "Upcoming meetups & 1-tap RSVPs",
    },
  },
];

// Circular signed offset in [-floor(N/2), +floor(N/2)]
function getSignedOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function ProductShowcase() {
  const { locale } = useLanguage();
  const copy = APP_GALLERY_COPY[locale];
  const total = ALL_SCREENS.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  // Optional gentle scrub when moving cursor horizontally across the stage
  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    // Map horizontal cursor sweep softly across nearby screens if needed?
    // Keep click + arrows crisp, and only subtle tilt/hover on cards so user has full control.
    void ratio;
  };

  const activeScreen = ALL_SCREENS[activeIndex];

  return (
    <section
      id="screens"
      className="relative z-10 py-10 lg:py-14 bg-white border-y border-slate-200 overflow-hidden"
    >
      <SectionBackdrop variant="organic" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Clean Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-3 text-sm text-[var(--subheading-color)] sm:text-base">
            {copy.subheading}
          </p>
        </div>

        {/* Coverflow Arc Carousel Stage */}
        <div
          onMouseMove={handleStageMouseMove}
          className="relative mt-8 flex h-[395px] sm:h-[445px] items-center justify-center select-none"
        >
          {/* Left / Right Nav Controls */}
          <button
            type="button"
            aria-label="Previous screen"
            onClick={() => step(-1)}
            className="absolute left-0 sm:left-2 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0F172A] shadow-md hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Next screen"
            onClick={() => step(1)}
            className="absolute right-0 sm:right-2 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0F172A] shadow-md hover:bg-slate-50 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Arched Perspective Cards */}
          <div className="relative flex h-full w-full items-center justify-center">
            {ALL_SCREENS.map((item, idx) => {
              const offset = getSignedOffset(idx, activeIndex, total);
              const abs = Math.abs(offset);

              // Show center + 3 cards on each side (7 visible in the arc, matching reference)
              if (abs > 3) return null;

              const scaleMap: Record<number, number> = {
                0: 1,
                1: 0.88,
                2: 0.76,
                3: 0.64,
              };
              const xOffsetPx = offset * 145;
              const scale = scaleMap[abs] ?? 0.6;
              const zIndex = 30 - abs * 8;
              const opacity = abs === 3 ? 0.65 : abs === 2 ? 0.85 : 1;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={item.title[locale]}
                  aria-pressed={offset === 0}
                  style={{
                    transform: `translate3d(${xOffsetPx}px, 0, 0) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className={cn(
                    "absolute w-[176px] sm:w-[198px] overflow-hidden rounded-3xl border bg-white p-1.5 transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
                    offset === 0
                      ? "border-[var(--brand-orange)]/60 shadow-2xl shadow-slate-900/20 ring-2 ring-orange-500/20"
                      : "border-slate-200/90 shadow-lg hover:border-emerald-300"
                  )}
                >
                  <div className="overflow-hidden rounded-[1.25rem] bg-white">
                    <Image
                      src={item.src}
                      alt={item.title[locale]}
                      width={360}
                      height={740}
                      className="h-auto w-full object-contain mix-blend-multiply"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Bottom Highlight Strip (Matching Reference Layout) */}
        <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-6 border-t border-slate-200 pt-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
          <div className="px-4">
            <div className="text-2xl font-bold tracking-tight text-[var(--brand-green)] sm:text-3xl">
              {copy.stat1Val}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--subheading-color)] sm:text-sm">
              {copy.stat1Label}
            </div>
          </div>

          <div className="px-4">
            <div className="text-2xl font-bold tracking-tight text-[var(--brand-orange)] sm:text-3xl">
              {activeScreen.title[locale]}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--subheading-color)] sm:text-sm">
              {activeScreen.subtitle[locale]}
            </div>
          </div>

          <div className="px-4">
            <div className="text-2xl font-bold tracking-tight text-[var(--heading-color)] sm:text-3xl">
              {copy.stat3Val}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--subheading-color)] sm:text-sm">
              {copy.stat3Label}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
