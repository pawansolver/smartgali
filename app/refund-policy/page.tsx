import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { LegalPageView } from "@/components/shared/LegalPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Refund & Cancellation Policy — SmartGali",
  description:
    "Refund and cancellation policy aligned with Consumer Protection (E-Commerce) Rules 2020 and RBI settlement timelines for SmartGali by NighwanTech.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return <LegalPageView doc="refund" />;
}
