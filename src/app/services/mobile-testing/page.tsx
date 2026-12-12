import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Mobile Application Testing", description: "iOS and Android testing with Appium automation and compatibility planning." };

export default function MobileTestingPage() {
  const service = services.find((item) => item.slug === "mobile-testing");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
