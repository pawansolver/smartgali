import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { SocietyPageView } from "@/components/solutions/SocietyPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Society & Gate Security — SmartGali",
  description:
    "Manage apartment gate security, visitor approvals, committees, EV smart parking slots and resident complaint resolution cleanly on SmartGali.",
  path: "/solutions/societies",
  keywords: ["society management", "gate visitor app", "smart parking RWA", "apartment helpdesk"],
});

export default function SocietiesSolutionPage() {
  return <SocietyPageView />;
}
