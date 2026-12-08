import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { SolutionPageTemplate } from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = createPageMetadata({
  title: "Residents & Customers — SmartGali Solutions",
  description:
    "Discover local shops with variants, book verified home services with a doorstep safety PIN, track orders, and connect with neighbours and societies.",
  path: "/solutions/residents",
  keywords: ["resident app", "local marketplace", "home services", "neighbourhood feed"],
});

export default function ResidentsSolutionPage() {
  return <SolutionPageTemplate solutionKey="residents" />;
}
