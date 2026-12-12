import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/content/services";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "QA Services" };

export default function ServicesPage() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">QA Services</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Practical quality engineering for dependable releases
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Choose a focused QA service or combine strategy, testing and automation into an ongoing quality partnership.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">Request a QA Consultation</Link>
          </Button>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-semibold text-slate-950">Engagement options</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["QA Assessment", "Review risks, current practices and release quality; receive a practical test approach."],
              ["Project Delivery", "Address an agreed scope such as automation, API coverage or performance testing."],
              ["Ongoing QA Support", "Provide recurring testing, regression execution and release-quality reporting."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
