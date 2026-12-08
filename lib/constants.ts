import type { Metadata } from "next";

export const BRAND_COLORS = {
  navy: "#0F172A",
  blue: "#2563EB",
  amber: "#F59E0B",
  background: "#F8FAFC",
  white: "#FFFFFF",
} as const;

export const SITE_CONFIG = {
  name: "SmartGali",
  parentCompanyName: "NighwanTech",
  parentCompanyUrl: "https://nighwantech.com/",
  coreMessage: "Har Gali Smart, Har Pados Connected.",
  mainHeadline: "Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.",
  description:
    "Welcome to SmartGali by NighwanTech — Apne Mohalle aur Society Ki Har Zaroorat Ek Hi App Par. Local shops, verified home services, community connect & smart RWA management.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smartgali.com",
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL?.trim() || "",
  appUrl:
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    "https://play.google.com/store/apps/details?id=com.nighwantech.smartgali",
  contact: {
    email: "connect@smartgali.com",
    whatsappNumber: "919523922090",
    whatsappDisplay: "+91 9523922090",
    headOffice: {
      label: "Head Office — Hyderabad",
      address: "Gulmohar Park, Hyderabad, Telangana 500019",
      phone: "+91 8985025794",
      phoneHref: "tel:+918985025794",
    },
    regionalOffice: {
      label: "Regional Office — Patna",
      address: "9th Floor, Biscomaun Bhawan, Patna, Bihar 800001",
      phone: "+91 9523922090",
      phoneHref: "tel:+919523922090",
    },
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
    x: process.env.NEXT_PUBLIC_X_URL?.trim() || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "",
  },
} as const;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetaInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const ogImageUrl = "/opengraph-image";
  return {
    title,
    description,
    keywords: [
      "SmartGali",
      "NighwanTech",
      "neighbourhood platform",
      "hyperlocal marketplace",
      "society management",
      "home services India",
      "RWA management",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | SmartGali`,
      description,
      url: canonicalPath,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "SmartGali — Har Gali Smart, Har Pados Connected.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | SmartGali`,
      description,
      images: ["/twitter-image"],
    },
  };
}
