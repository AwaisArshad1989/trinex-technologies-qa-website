import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceContent } from "@/content/services";

export function ServiceCard({ service }: { service: ServiceContent }) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex min-h-72 flex-col rounded-xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-950">{service.title}</h3>
      <p className="mt-3 flex-1 leading-7 text-slate-600">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700">
        Explore service
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
