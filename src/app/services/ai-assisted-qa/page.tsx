import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "AI-Assisted QA", description: "Carefully scoped AI-assisted QA workflows with human validation." };

export default function AiAssistedQaPage() {
  const service = services.find((item) => item.slug === "ai-assisted-qa");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
