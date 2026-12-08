import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { AboutPageView } from "@/components/about/AboutPageView";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — SmartGali",
  description:
    "Learn why SmartGali was built for Indian neighbourhoods, our four everyday promises, who we help, and the team behind the platform.",
  path: "/about",
  keywords: ["About SmartGali", "neighbourhood network", "SmartGali team"],
});

export default function AboutPage() {
  return <AboutPageView />;
}
