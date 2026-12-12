import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "QA Strategy & Manual Testing", description: "Risk-led QA strategy, manual testing and quality reporting." };

export default function QaStrategyPage() {
  const service = services.find((item) => item.slug === "qa-strategy");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
