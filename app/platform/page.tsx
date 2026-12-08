import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/constants";
import { PlatformPageView } from "@/components/platform/PlatformPageView";

export const metadata: Metadata = createPageMetadata({
  title: "Platform & Enterprise Architecture — SmartGali",
  description:
    "Explore SmartGali's unified architecture: Flutter app, 15 documented platform modules, Node.js/Express backend, MySQL, Redis, Socket.IO, BullMQ, FCM, Razorpay, and Next.js Super Admin governance.",
  path: "/platform",
  keywords: [
    "SmartGali architecture",
    "Flutter Node.js MySQL Redis",
    "RBAC PBAC governance",
    "15 platform modules",
  ],
});

export default function PlatformPage() {
  return <PlatformPageView />;
}
