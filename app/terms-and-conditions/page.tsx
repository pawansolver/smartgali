import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { LegalPageView } from "@/components/shared/LegalPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions — SmartGali",
  description:
    "SmartGali Terms of Service governed by the IT Act 2000, IT Intermediary Rules 2021 & Consumer Protection (E-Commerce) Rules 2020.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return <LegalPageView doc="terms" />;
}
