"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import type { Locale } from "@/data/i18n/types";

interface StoryStep {
  id: string;
  image: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

const SECTION_COPY: Record<Locale, { prefix: string; accent: string }> = {
  en: {
    prefix: "SmartGali Helps Your Mohalla ",
    accent: "Connect & Grow",
  },
  hi: {
    prefix: "SmartGali आपके मोहल्ले को बनाए ",
    accent: "स्मार्ट और जुड़ा हुआ",
  },
  hinglish: {
    prefix: "SmartGali Aapke Mohalle Ko Banaye ",
    accent: "Connect & Grow",
  },
};

const STORY_STEPS: StoryStep[] = [
  {
    id: "discover",
    image: "/images/story/step-1-discover.jpg",
    title: {
      en: "Discover Nearby Shops & Services",
      hi: "पास की दुकानें और सेवाएँ खोजें",
      hinglish: "Discover Nearby Shops & Services",
    },
    subtitle: {
      en: "Pin-matched local stores & verified experts",
      hi: "आपके पिन से जुड़ी दुकानें और सत्यापित विशेषज्ञ",
      hinglish: "Pin-matched local stores & verified experts",
    },
  },
  {
    id: "connect",
    image: "/images/story/step-2-connect.jpg",
    title: {
      en: "Book, Order & Chat Safely",
      hi: "आसानी से बुक, ऑर्डर और चैट करें",
      hinglish: "Book, Order & Chat Safely",
    },
    subtitle: {
      en: "Doorstep Safety PIN, live slots & instant alerts",
      hi: "डोरस्टेप सेफ़्टी PIN, लाइव स्लॉट और तुरंत अलर्ट",
      hinglish: "Doorstep Safety PIN, live slots & instant alerts",
    },
  },
  {
    id: "grow",
    image: "/images/story/step-3-grow.jpg",
    title: {
      en: "Smart Society & Local Growth",
      hi: "स्मार्ट सोसाइटी और लोकल ग्रोथ",
      hinglish: "Smart Society & Local Growth",
    },
    subtitle: {
      en: "Residents, shopkeepers & RWAs thriving together",
      hi: "निवासी, दुकानदार और RWA सब साथ बढ़ें आगे",
      hinglish: "Residents, shopkeepers & RWAs sab saath badhein",
    },
  },
];

export function SmartGaliStorySection() {
  const { locale } = useLanguage();
  const copy = SECTION_COPY[locale];

  return (
    <section
      id="story"
      className="relative overflow-hidden pt-10 pb-20 lg:pt-12 lg:pb-24 bg-[#F7F5F0] border-b border-stone-200/80"
    >
      <SectionBackdrop variant="skyline" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
          {copy.prefix}
          {copy.accent}
        </h2>

        <div className="mt-7 grid grid-cols-1 items-start gap-6 md:grid-cols-11 md:gap-2">
          {/* Step 1 */}
          <div className="md:col-span-3 flex flex-col items-center text-center">
            <div className="relative h-44 w-44 sm:h-48 sm:w-48">
              <Image
                src={STORY_STEPS[0].image}
                alt={STORY_STEPS[0].title[locale]}
                fill
                sizes="224px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <h3 className="mt-4 text-base font-bold tracking-tight text-[#0F172A]">
              {STORY_STEPS[0].title[locale]}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {STORY_STEPS[0].subtitle[locale]}
            </p>
          </div>

          {/* Curvy Loop Arrow 1 -> 2 */}
          <div
            className="hidden md:flex md:col-span-1 items-center justify-center pt-20"
            aria-hidden="true"
          >
            <svg
              className="h-20 w-24 text-slate-400"
              viewBox="0 0 110 80"
              fill="none"
            >
              <path
                d="M6 54 C 24 72, 54 62, 50 42 C 47 26, 31 32, 37 46 C 45 64, 78 50, 98 20"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
              <path
                d="M89 19 L 100 18 L 97 29"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Step 2 */}
          <div className="md:col-span-3 flex flex-col items-center text-center">
            <div className="relative h-40 w-40 sm:h-44 sm:w-44">
              <Image
                src={STORY_STEPS[1].image}
                alt={STORY_STEPS[1].title[locale]}
                fill
                sizes="224px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <h3 className="mt-4 text-base font-bold tracking-tight text-[#0F172A]">
              {STORY_STEPS[1].title[locale]}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {STORY_STEPS[1].subtitle[locale]}
            </p>
          </div>

          {/* Curvy Loop Arrow 2 -> 3 */}
          <div
            className="hidden md:flex md:col-span-1 items-center justify-center pt-20"
            aria-hidden="true"
          >
            <svg
              className="h-20 w-24 text-slate-400"
              viewBox="0 0 110 80"
              fill="none"
            >
              <path
                d="M6 26 C 24 8, 54 18, 50 38 C 47 54, 31 48, 37 34 C 45 16, 78 30, 98 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
              <path
                d="M97 51 L 100 62 L 89 61"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Step 3 */}
          <div className="md:col-span-3 flex flex-col items-center text-center">
            <div className="relative h-40 w-40 sm:h-44 sm:w-44">
              <Image
                src={STORY_STEPS[2].image}
                alt={STORY_STEPS[2].title[locale]}
                fill
                sizes="224px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <h3 className="mt-4 text-base font-bold tracking-tight text-[#0F172A]">
              {STORY_STEPS[2].title[locale]}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {STORY_STEPS[2].subtitle[locale]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
