import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { HowItWorksPageView } from "@/components/workflows/HowItWorksPageView";

export const metadata: Metadata = createPageMetadata({
  title: "How It Works — SmartGali",
  description:
    "See in 4 simple steps how families, local shops, home service experts and housing societies connect cleanly on SmartGali.",
  path: "/how-it-works",
  keywords: ["how SmartGali works", "resident guide", "shop guide", "society guide"],
});

export default function HowItWorksPage() {
  return <HowItWorksPageView />;
}
