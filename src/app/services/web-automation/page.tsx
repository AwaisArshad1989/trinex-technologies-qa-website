import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Web Test Automation", description: "Maintainable Selenium and Playwright automation for web applications." };

export default function WebAutomationPage() {
  const service = services.find((item) => item.slug === "web-automation");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
