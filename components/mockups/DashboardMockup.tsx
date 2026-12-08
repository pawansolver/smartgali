"use client";

import { ResidentMockup } from "@/components/mockups/ResidentMockup";
import { BusinessDashboardMockup } from "@/components/mockups/BusinessDashboardMockup";
import { ProviderDashboardMockup } from "@/components/mockups/ProviderDashboardMockup";
import { SocietyDashboardMockup } from "@/components/mockups/SocietyDashboardMockup";
import { AdminPortalMockup } from "@/components/mockups/AdminPortalMockup";

export type ShowcaseTabId =
  | "resident-app"
  | "local-marketplace"
  | "home-services"
  | "community"
  | "society-management"
  | "business-dashboard"
  | "provider-dashboard"
  | "admin-portal";

interface DashboardMockupProps {
  tab: ShowcaseTabId;
}

export function DashboardMockup({ tab }: DashboardMockupProps) {
  switch (tab) {
    case "resident-app":
      return <ResidentMockup key="resident-app" initialMode="home" allowModeSwitch={false} />;
    case "local-marketplace":
      return <ResidentMockup key="local-marketplace" initialMode="marketplace" allowModeSwitch={false} />;
    case "home-services":
      return <ResidentMockup key="home-services" initialMode="services" allowModeSwitch={false} />;
    case "community":
      return <ResidentMockup key="community" initialMode="community" allowModeSwitch={false} />;
    case "society-management":
      return <SocietyDashboardMockup />;
    case "business-dashboard":
      return <BusinessDashboardMockup />;
    case "provider-dashboard":
      return <ProviderDashboardMockup />;
    case "admin-portal":
      return <AdminPortalMockup />;
  }
}
