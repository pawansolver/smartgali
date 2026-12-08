import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/shared/BackToTop";
import { WhatsAppFloatingButton } from "@/components/shared/WhatsAppFloatingButton";
import { MotionProvider } from "@/components/shared/MotionPrimitives";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.parentCompanyName, url: SITE_CONFIG.parentCompanyUrl }],
  publisher: SITE_CONFIG.parentCompanyName,
  title: {
    default: "SmartGali — Har Gali Smart, Har Pados Connected.",
    template: "%s | SmartGali",
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_CONFIG.name,
    title: "Welcome to SmartGali — Har Gali Smart, Har Pados Connected.",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SmartGali by NighwanTech — Har Gali Smart, Har Pados Connected.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welcome to SmartGali — Har Gali Smart, Har Pados Connected.",
    description: SITE_CONFIG.description,
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] antialiased">
        <LanguageProvider>
          <MotionProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloatingButton />
            <BackToTop />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
