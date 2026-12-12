import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "API & Integration Testing", description: "REST API, Postman and integration workflow testing." };

export default function ApiTestingPage() {
  const service = services.find((item) => item.slug === "api-testing");
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
