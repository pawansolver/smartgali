import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSolutionSection } from "@/components/home/ProblemSolutionSection";
import { RoleSelector } from "@/components/home/RoleSelector";
import { WhySmartGaliSection } from "@/components/home/WhySmartGaliSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { HomeWorkflowSection } from "@/components/home/HomeWorkflowSection";
import { SmartGaliStorySection } from "@/components/home/SmartGaliStorySection";
import { WhySmartGaliWinsSection } from "@/components/home/WhySmartGaliWinsSection";
import { TeamSection } from "@/components/shared/TeamSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { EnterpriseCTA } from "@/components/shared/EnterpriseCTA";

export const metadata: Metadata = createPageMetadata({
  title: "SmartGali — Har Gali Smart, Har Pados Connected.",
  description:
    "Discover nearby shops, book home services, connect with neighbours, manage society operations, and simplify everyday community living — all through one unified platform.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSolutionSection />
      <RoleSelector />
      <WhySmartGaliSection />
      <ProductShowcase />
      <SmartGaliStorySection />
      <HomeWorkflowSection />
      <WhySmartGaliWinsSection />
      <TeamSection />
      <HomeFaqSection />
      <EnterpriseCTA />
    </>
  );
}
