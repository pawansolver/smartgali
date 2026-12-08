import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { BusinessPageView } from "@/components/solutions/BusinessPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Local Business — SmartGali",
  description:
    "Help nearby families discover your kirana store, medical shop, bakery, hardware store or boutique with easy delivery, store pickup and monthly offers.",
  path: "/solutions/businesses",
  keywords: ["local shop online", "kirana storefront", "neighbourhood business", "store pickup"],
});

export default function BusinessesSolutionPage() {
  return <BusinessPageView />;
}
