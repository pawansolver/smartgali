import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { ContactPageView } from "@/components/contact/ContactPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Demo & Contact — SmartGali",
  description:
    "Request a SmartGali platform demo or partner walkthrough for your residential society, local shop, or home service agency.",
  path: "/contact",
  keywords: ["SmartGali demo", "contact SmartGali", "RWA demo", "partner onboarding"],
});

export default function ContactPage() {
  return <ContactPageView />;
}
