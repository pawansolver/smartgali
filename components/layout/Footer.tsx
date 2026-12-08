"use client";

import Link from "next/link";
import { ArrowRight, Globe, MessageCircle, Share2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getNavGroups } from "@/data/i18n/navbar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { SmartGaliLogo } from "@/components/shared/SmartGaliLogo";
import DitheredFooter, {
  type FooterColumn,
  type FooterSocial,
} from "@/components/ui/dithered-footer";

const HOME_LABEL = {
  en: "Home",
  hi: "होम",
  hinglish: "Home",
} as const;

const FOOTER_LABELS = {
  en: {
    colMain: "Menu",
    colModules: "Solutions",
    colConnect: "Get Started",
    team: "Our Team",
    getDemo: "Get a Demo",
    getItOn: "GET IT ON",
    playStore: "Google Play",
    subscribeHeading: "Get SmartGali updates by email",
    subscribePlaceholder: "you@example.com",
    subscribeBtn: "Subscribe",
    subscribing: "Subscribing…",
    doneMsg: "Thanks. You're on the SmartGali update list.",
    errorMsg: "That didn't go through. Please try again.",
    backToTop: "Back to top",
  },
  hi: {
    colMain: "मुख्य मेनू",
    colModules: "मॉड्यूल्स",
    colConnect: "शुरू करें",
    team: "हमारी टीम",
    getDemo: "डेमो बुक करें",
    getItOn: "GET IT ON",
    playStore: "Google Play",
    subscribeHeading: "ईमेल पर SmartGali अपडेट पाएं",
    subscribePlaceholder: "name@example.com",
    subscribeBtn: "सब्सक्राइब करें",
    subscribing: "भेज रहे हैं…",
    doneMsg: "धन्यवाद! आप अपडेट सूची में जुड़ गए हैं।",
    errorMsg: "कृपया पुनः प्रयास करें।",
    backToTop: "ऊपर जाएं",
  },
  hinglish: {
    colMain: "Menu",
    colModules: "Solutions",
    colConnect: "Get Started",
    team: "Our Team",
    getDemo: "Get a Demo",
    getItOn: "GET IT ON",
    playStore: "Google Play",
    subscribeHeading: "Email par SmartGali updates paayein",
    subscribePlaceholder: "you@example.com",
    subscribeBtn: "Subscribe",
    subscribing: "Subscribing…",
    doneMsg: "Shukriya! Aap SmartGali update list mein add ho gaye.",
    errorMsg: "Kuch gadbad hui, dubara try karein.",
    backToTop: "Back to top",
  },
} as const;

export function Footer() {
  const { locale } = useLanguage();
  const f = UI_STRINGS[locale].footer;
  const copy = FOOTER_LABELS[locale];
  const navGroups = getNavGroups(locale);

  // Synced 1:1 with Navbar items: Home, About, Services, Business, Society, How It Works
  const homeAndAbout = [
    { label: HOME_LABEL[locale], href: "/" },
    ...navGroups
      .filter((g) => g.id === "about" || g.id === "how-it-works")
      .map((g) => ({ label: g.label, href: g.href })),
  ];

  const moduleLinks = navGroups
    .filter((g) => g.id === "services" || g.id === "business" || g.id === "society")
    .map((g) => ({ label: g.label, href: g.href }));

  const columns: FooterColumn[] = [
    {
      title: copy.colMain,
      links: homeAndAbout,
    },
    {
      title: copy.colModules,
      links: moduleLinks,
    },
    {
      title: copy.colConnect,
      links: [
        { label: f.links.requestDemo, href: "/contact" },
        { label: copy.playStore, href: SITE_CONFIG.appUrl, external: true },
        { label: copy.team, href: "/team" },
      ],
    },
  ];

  const rawSocials: (FooterSocial | null)[] = [
    SITE_CONFIG.social.linkedin
      ? {
          label: "LinkedIn",
          href: SITE_CONFIG.social.linkedin,
          icon: <Globe className="h-4 w-4" />,
        }
      : null,
    SITE_CONFIG.social.x
      ? {
          label: "X",
          href: SITE_CONFIG.social.x,
          icon: <MessageCircle className="h-4 w-4" />,
        }
      : null,
    SITE_CONFIG.social.instagram
      ? {
          label: "Instagram",
          href: SITE_CONFIG.social.instagram,
          icon: <Share2 className="h-4 w-4" />,
        }
      : null,
  ];
  const socials = rawSocials.filter(
    (item): item is FooterSocial => item !== null
  );

  return (
    <DitheredFooter
      brand={SITE_CONFIG.name}
      brandNode={<SmartGaliLogo variant="light" />}
      brandHref="/"
      tagline={f.brandTagline}
      columns={columns}
      socials={socials}
      legal={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-and-conditions" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
      copyright={
        <span>
          © {new Date().getFullYear()}{" "}
          <a
            href={SITE_CONFIG.parentCompanyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0F172A] underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[var(--brand-orange)] hover:decoration-[var(--brand-orange)]"
          >
            {SITE_CONFIG.parentCompanyName}
          </a>
          . All rights reserved. ·{" "}
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="font-medium text-slate-600 hover:text-[var(--brand-orange)]"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </span>
      }
      status={null}
      showBackToTop={false}
      accent="#ea7c24"
      controlsSlot={<LanguageSwitcher variant="light" compact />}
      ctaSlot={
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#fb923c] via-[#ea7c24] to-[#d96b16] px-5 py-2.5 text-xs font-extrabold tracking-tight text-white shadow-[0_10px_22px_-6px_rgba(234,124,36,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] transition-transform hover:-translate-y-0.5 hover:brightness-105"
          >
            <span>{copy.getDemo}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href={SITE_CONFIG.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.getItOn} ${copy.playStore}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#0F172A] px-4 py-2 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#00D2FF"
                d="M3.6 2.1c-.4.4-.6 1-.6 1.7v16.4c0 .7.2 1.3.6 1.7l.1.1 9.2-9.2v-.2L3.7 2l-.1.1z"
              />
              <path
                fill="#00F076"
                d="M16 15.8l-3.1-3.1v-.2L16 9.4l.1.1 3.6 2.1c1 .6 1 1.6 0 2.2l-3.6 2.1-.1-.1z"
              />
              <path
                fill="#FF3A44"
                d="M16.1 15.9L12.9 12.7 3.6 22c.3.4.9.4 1.6 0l10.9-6.1z"
              />
              <path
                fill="#FFC900"
                d="M16.1 9.3L5.2 3.2c-.7-.4-1.3-.3-1.6 0l9.3 9.3 3.2-3.2z"
              />
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[8px] font-semibold uppercase tracking-wider text-slate-300">
                {copy.getItOn}
              </span>
              <span className="mt-0.5 text-xs font-extrabold tracking-tight text-white">
                {copy.playStore}
              </span>
            </div>
          </a>
        </div>
      }
      subscribeHeading={copy.subscribeHeading}
      subscribePlaceholder={copy.subscribePlaceholder}
      subscribeButtonLabel={copy.subscribeBtn}
      subscribingLabel={copy.subscribing}
      subscribeSuccessMessage={copy.doneMsg}
      subscribeErrorMessage={copy.errorMsg}
      backToTopLabel={copy.backToTop}
      onSubscribe={() => new Promise((resolve) => setTimeout(resolve, 450))}
    />
  );
}
