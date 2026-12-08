import type { Locale } from "@/data/i18n/types";
import { SITE_CONFIG } from "@/lib/constants";

export type WhatsAppModuleKey =
  | "general"
  | "residents"
  | "businesses"
  | "service-partners"
  | "societies"
  | "platform"
  | "demo";

export interface WhatsAppModulePreset {
  key: WhatsAppModuleKey;
  label: Record<Locale, string>;
  message: Record<Locale, string>;
}

export const WHATSAPP_MODULE_PRESETS: WhatsAppModulePreset[] = [
  {
    key: "general",
    label: {
      en: "SmartGali Overview",
      hi: "SmartGali परिचय",
      hinglish: "SmartGali Overview",
    },
    message: {
      en: "Namaste SmartGali Team! I visited smartgali.com and would like to know more about the SmartGali ecosystem (Shops, Home Services, Community & Society RWA).",
      hi: "नमस्ते SmartGali टीम! मैंने smartgali.com देखा और मैं SmartGali प्लेटफ़ॉर्म (दुकान, होम सर्विस, कम्युनिटी और सोसाइटी RWA) के बारे में जानना चाहता हूँ।",
      hinglish:
        "Namaste SmartGali Team! Maine smartgali.com visit kiya hai aur mujhe SmartGali ecosystem (Shops, Home Services, Community & Society RWA) ke baare mein jaankari chahiye.",
    },
  },
  {
    key: "societies",
    label: {
      en: "Societies & RWA",
      hi: "सोसाइटी व RWA",
      hinglish: "Societies & RWA",
    },
    message: {
      en: "Namaste SmartGali Team! I'm interested in SmartGali's Society & RWA Module (Gate Security, Visitor Pass, Helpdesk SLAs, Billing & EV Parking). Please schedule a demo.",
      hi: "नमस्ते SmartGali टीम! मुझे सोसाइटी और RWA मॉड्यूल (गेट सुरक्षा, विज़िटर पास, हेल्पडेस्क व पार्किंग) के डेमो और ऑनबोर्डिंग की जानकारी चाहिए।",
      hinglish:
        "Namaste SmartGali Team! Mujhe Society & RWA Module (Gate Security, Visitor Pass, Helpdesk & Billing) ka demo aur onboarding details chahiye.",
    },
  },
  {
    key: "businesses",
    label: {
      en: "Local Business Store",
      hi: "लोकल बिज़नेस",
      hinglish: "Local Business",
    },
    message: {
      en: "Namaste SmartGali Team! I want to onboard my Local Shop / Business onto SmartGali (Digital Storefront, Catalog, Offers & Orders). Please guide me.",
      hi: "नमस्ते SmartGali टीम! मैं अपनी स्थानीय दुकान / व्यापार को SmartGali डिजिटल स्टोरफ्रंट पर जोड़ना चाहता हूँ। कृपया मार्गदर्शन करें।",
      hinglish:
        "Namaste SmartGali Team! Main apni Local Shop / Business ko SmartGali Digital Storefront par onboard karna chahta hoon. Kripya help karein.",
    },
  },
  {
    key: "service-partners",
    label: {
      en: "Service Partner",
      hi: "सर्विस पार्टनर",
      hinglish: "Service Partner",
    },
    message: {
      en: "Namaste SmartGali Team! I want to join as a Verified Service Partner on SmartGali (Service Packages, Slot Booking & 4-Digit Safety PIN). Please share onboarding steps.",
      hi: "नमस्ते SmartGali टीम! मैं SmartGali पर सत्यापित सर्विस पार्टनर के रूप में जुड़ना चाहता हूँ। कृपया ऑनबोर्डिंग प्रक्रिया साझा करें।",
      hinglish:
        "Namaste SmartGali Team! Main SmartGali par Verified Service Partner ke roop mein judna chahta hoon (Packages, Slots & 4-PIN). Onboarding steps share karein.",
    },
  },
  {
    key: "residents",
    label: {
      en: "Residents & App",
      hi: "निवासी और ऐप",
      hinglish: "Residents & App",
    },
    message: {
      en: "Namaste SmartGali Team! I'm exploring SmartGali for Residents (Nearby Shops, Trusted Home Services & Neighbourhood Community). Please share app & society access info.",
      hi: "नमस्ते SmartGali टीम! मैं निवासियों के लिए SmartGali ऐप (नज़दीकी दुकान, होम सर्विस और मोहल्ला नेटवर्क) के बारे में जानना चाहता हूँ।",
      hinglish:
        "Namaste SmartGali Team! Main Residents ke liye SmartGali App (Nearby Shops, Home Services & Mohalla Connect) ke baare mein poochhna chahta hoon.",
    },
  },
  {
    key: "platform",
    label: {
      en: "Platform & Architecture",
      hi: "प्लेटफ़ॉर्म आर्किटेक्चर",
      hinglish: "Platform Walkthrough",
    },
    message: {
      en: "Namaste SmartGali Team! I'd like an architectural walkthrough of SmartGali's 15-module platform, RBAC/PBAC controls, and Admin CRM console.",
      hi: "नमस्ते SmartGali टीम! मैं SmartGali के 15-मॉड्यूल प्लेटफ़ॉर्म आर्किटेक्चर और एडमिन कंसोल का वॉकथ्रू देखना चाहता हूँ।",
      hinglish:
        "Namaste SmartGali Team! Mujhe SmartGali ke 15-module platform architecture aur Admin Console ka walkthrough chahiye.",
    },
  },
  {
    key: "demo",
    label: {
      en: "Enterprise Demo",
      hi: "एंटरप्राइज़ डेमो",
      hinglish: "Enterprise Demo",
    },
    message: {
      en: "Namaste SmartGali Team! I'd like to book an official live demo of SmartGali for our society/organization. Please share available slots.",
      hi: "नमस्ते SmartGali टीम! मैं अपनी संस्था / सोसाइटी के लिए SmartGali का लाइव डेमो बुक करना चाहता हूँ। कृपया उपलब्ध समय साझा करें।",
      hinglish:
        "Namaste SmartGali Team! Main apni society/organization ke liye SmartGali ka live demo book karna chahta hoon. Available slots batayein.",
    },
  },
];

export function resolveWhatsAppModuleFromPath(pathname: string | null): WhatsAppModuleKey {
  if (!pathname) return "general";
  if (pathname.startsWith("/solutions/societies")) return "societies";
  if (pathname.startsWith("/solutions/businesses")) return "businesses";
  if (pathname.startsWith("/solutions/service-partners")) return "service-partners";
  if (pathname.startsWith("/solutions/residents")) return "residents";
  if (pathname.startsWith("/platform") || pathname.startsWith("/how-it-works")) {
    return "platform";
  }
  if (pathname.startsWith("/contact") || pathname.startsWith("/about") || pathname.startsWith("/team")) {
    return "demo";
  }
  return "general";
}

export function getWhatsAppPreset(key: WhatsAppModuleKey): WhatsAppModulePreset {
  return (
    WHATSAPP_MODULE_PRESETS.find((item) => item.key === key) ||
    WHATSAPP_MODULE_PRESETS[0]
  );
}

export function buildWhatsAppUrl(
  moduleKey: WhatsAppModuleKey,
  locale: Locale = "en"
): string {
  const preset = getWhatsAppPreset(moduleKey);
  const text = preset.message[locale] || preset.message.en;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}
