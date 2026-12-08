import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { TeamSection } from "@/components/shared/TeamSection";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";

export const metadata: Metadata = createPageMetadata({
  title: "Leadership & Team — SmartGali",
  description:
    "Meet Sandeep Kumar (Founder & CEO), Niraj Kumar (CTO), and Pawan Kumar (Lead Developer & Project Manager) building India's verified neighbourhood & society ecosystem.",
  path: "/team",
  keywords: [
    "SmartGali team",
    "Sandeep Kumar Founder SmartGali",
    "Niraj Kumar CTO SmartGali",
    "Pawan Kumar Developer SmartGali",
  ],
});

export default function TeamPage() {
  return (
    <>
      <TeamSection showPageLink={false} />
      <EnterpriseCTA />
    </>
  );
}
