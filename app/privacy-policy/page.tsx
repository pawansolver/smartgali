import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { LegalPageView } from "@/components/shared/LegalPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy — SmartGali",
  description:
    "SmartGali Privacy Policy aligned with India's DPDP Act 2023, IT Act 2000 & SPDI Rules 2011 by NighwanTech.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPageView doc="privacy" />;
}
