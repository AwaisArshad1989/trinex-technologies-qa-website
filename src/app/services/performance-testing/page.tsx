import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Performance & Load Testing", description: "JMeter workload, load and performance testing with practical analysis." };

export default function PerformanceTestingPage() {
  const service = services.find((item) => item.slug === "performance-testing");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
