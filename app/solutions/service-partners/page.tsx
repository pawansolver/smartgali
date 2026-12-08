import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { ServicesPageView } from "@/components/solutions/ServicesPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Home Services — SmartGali",
  description:
    "Book verified electricians, plumbers, AC technicians and home experts near your street with clear prices, confirmed time slots and a 4-digit doorstep Safety PIN.",
  path: "/solutions/service-partners",
  keywords: ["home services", "local electricians", "verified plumbers", "doorstep PIN"],
});

export default function ServicePartnersSolutionPage() {
  return <ServicesPageView />;
}
