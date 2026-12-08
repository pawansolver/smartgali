"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import type { Locale } from "@/data/i18n/types";
import { cn } from "@/lib/utils";

type TeamFilterId = "all" | "leadership" | "technology" | "execution";

interface TeamMember {
  id: string;
  filterKey: Exclude<TeamFilterId, "all">;
  name: string;
  role: Record<Locale, string>;
  image: string;
  imageBg: string;
  bio: Record<Locale, string>;
}

const SECTION_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewTeamPage: string;
    filters: { id: TeamFilterId; label: string }[];
  }
> = {
  en: {
    eyebrow: "OUR LEADERSHIP",
    heading: "A team building smarter Indian neighbourhoods.",
    subheading:
      "Combining vision, scalable engineering, and end-to-end execution to connect residents, local businesses, and societies.",
    viewTeamPage: "View dedicated team page",
    filters: [
      { id: "all", label: "All Leaders" },
      { id: "leadership", label: "Founder & CEO" },
      { id: "technology", label: "CTO" },
      { id: "execution", label: "Developer & PM" },
    ],
  },
  hi: {
    eyebrow: "हमारी लीडरशिप",
    heading: "भारत के हर मोहल्ले को स्मार्ट बनाने वाली टीम।",
    subheading:
      "दृष्टि, तकनीकी नेतृत्व और संपूर्ण इंजीनियरिंग के साथ निवासियों, दुकानों और सोसाइटियों को जोड़ने वाली टीम।",
    viewTeamPage: "टीम पेज देखें",
    filters: [
      { id: "all", label: "सभी लीडर्स" },
      { id: "leadership", label: "Founder & CEO" },
      { id: "technology", label: "CTO" },
      { id: "execution", label: "Developer & PM" },
    ],
  },
  hinglish: {
    eyebrow: "OUR LEADERSHIP",
    heading: "Ek team jo har Indian mohalle ko smart bana rahi hai.",
    subheading:
      "Vision, scalable technology aur end-to-end engineering ke saath residents, shops aur societies ko connect karne wali team.",
    viewTeamPage: "View dedicated team page",
    filters: [
      { id: "all", label: "All Leaders" },
      { id: "leadership", label: "Founder & CEO" },
      { id: "technology", label: "CTO" },
      { id: "execution", label: "Developer & PM" },
    ],
  },
};

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "sandeep-kumar",
    filterKey: "leadership",
    name: "Sandeep Kumar",
    role: {
      en: "Founder & CEO",
      hi: "फ़ाउंडर एवं CEO",
      hinglish: "Founder & CEO",
    },
    image: "/images/team/sandeep-kumar.jpg",
    imageBg: "bg-slate-900",
    bio: {
      en: "Leads SmartGali's product vision, neighbourhood-first mission, RWA & merchant partnerships, and growth across Indian cities.",
      hi: "SmartGali के विज़न, मोहल्ला-प्रथम मिशन, RWA और स्थानीय व्यापार साझेदारी तथा विस्तार रणनीति का नेतृत्व करते हैं।",
      hinglish:
        "SmartGali ke vision, mohalla-first mission, RWA & local merchant partnerships aur city-wide growth ko lead karte hain.",
    },
  },
  {
    id: "niraj-kumar",
    filterKey: "technology",
    name: "Niraj Kumar",
    role: {
      en: "Chief Technology Officer (CTO)",
      hi: "चीफ़ टेक्नोलॉजी ऑफ़िसर (CTO)",
      hinglish: "Chief Technology Officer (CTO)",
    },
    image: "/images/team/niraj-kumar.jpg",
    imageBg: "bg-gradient-to-b from-slate-100 to-slate-200",
    bio: {
      en: "Guides technology strategy, high-availability infrastructure governance, data security standards, and engineering excellence.",
      hi: "तकनीकी रणनीति, उच्च-उपलब्धता इंफ़्रास्ट्रक्चर, डेटा सुरक्षा मानकों और इंजीनियरिंग गुणवत्ता का मार्गदर्शन करते हैं।",
      hinglish:
        "Technology strategy, high-availability infrastructure, data security standards aur engineering quality ko guide karte hain.",
    },
  },
  {
    id: "pawan-kumar",
    filterKey: "execution",
    name: "Pawan Kumar",
    role: {
      en: "Lead Developer & Project Manager",
      hi: "लीड डेवलपर एवं प्रोजेक्ट मैनेजर",
      hinglish: "Lead Developer & Project Manager",
    },
    image: "/images/team/pawan-kumar.jpg",
    imageBg: "bg-[#0B1736]",
    bio: {
      en: "Architected, developed, and delivered the complete SmartGali software suite — mobile app, platform workflows, and web experience.",
      hi: "संपूर्ण SmartGali सॉफ्टवेयर — मोबाइल ऐप, सभी कोर वर्कफ़्लो और वेब अनुभव को स्वयं डिज़ाइन, डेवलप और प्रोजेक्ट मैनेज किया है।",
      hinglish:
        "Poora SmartGali ecosystem — mobile app, sabhi core workflows aur web platform — khud build aur project manage kiya hai.",
    },
  },
];

interface TeamSectionProps {
  showPageLink?: boolean;
}

export function TeamSection({ showPageLink = true }: TeamSectionProps) {
  const { locale } = useLanguage();
  const copy = SECTION_COPY[locale];
  const [filter, setFilter] = useState<TeamFilterId>("all");

  const visibleMembers =
    filter === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.filterKey === filter);

  return (
    <section
      id="team"
      className="relative overflow-hidden py-8 lg:py-11 bg-[#FDFCFA] border-y border-stone-200/80"
    >
      <SectionBackdrop variant="organic" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Sitewide Crisp Black Style */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--heading-color)] sm:text-3xl lg:text-[36px] lg:leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-[var(--subheading-color)] sm:text-sm">
            {copy.subheading}
          </p>

          {/* Compact Segmented Filter Control */}
          <div
            className="clay-pill mt-3.5 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/95 bg-white p-1"
            role="tablist"
            aria-label="Filter leadership by role"
          >
            {copy.filters.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-1 text-xs font-bold tracking-tight transition-all cursor-pointer",
                    isSelected
                      ? "bg-[#0F172A] text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-[#0F172A]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Screen Compact Enterprise 3-Card Grid (Uncropped Full Portraits) */}
        <div
          className={cn(
            "mx-auto mt-5 grid gap-6 lg:gap-8",
            visibleMembers.length === 1
              ? "max-w-sm grid-cols-1"
              : "max-w-[1000px] grid-cols-1 md:grid-cols-3"
          )}
        >
          {visibleMembers.map((member) => (
            <article
              key={member.id}
              className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.1)] transition-all duration-200 hover:-translate-y-1 hover:border-orange-300/80 hover:shadow-[0_22px_45px_-16px_rgba(15,23,42,0.16)]"
            >
              {/* Balanced Near-Square Portrait Frame — Full Image Visible Without Chopping */}
              <div
                className={cn(
                  "relative aspect-[1/0.92] w-full overflow-hidden rounded-xl ring-1 ring-slate-200/70",
                  member.imageBg
                )}
              >
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role[locale]}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 310px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Member Identity & Role */}
              <div className="mt-2.5 px-1">
                <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-[var(--brand-orange)]">
                  {member.role[locale]}
                </p>
              </div>

              {/* Subtle Dotted Separator */}
              <div
                className="my-2 border-b border-dotted border-slate-200 mx-1"
                aria-hidden="true"
              />

              {/* Concise Bio */}
              <p className="px-1 pb-1.5 text-xs leading-snug text-slate-600 flex-1">
                {member.bio[locale]}
              </p>

              {/* Subtle SmartGali Gradient Accent Line */}
              <div
                className="mx-1 mt-1 h-0.5 w-10 rounded-full bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-green)] opacity-80 group-hover:w-16 transition-all duration-300"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>

        {showPageLink && (
          <div className="mt-4 text-center">
            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[var(--brand-orange)] transition-colors"
            >
              <span>{copy.viewTeamPage}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
