import Link from "next/link";
import { Check } from "lucide-react";
import type { ServiceContent } from "@/content/services";
import { Button } from "@/components/ui/button";

export function ServiceDetail({ service }: { service: ServiceContent }) {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            QA Service
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {service.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Discuss This Service</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-slate-700 bg-transparent text-white hover:border-cyan-400 hover:text-cyan-300">
              <Link href="/projects">View QA Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">What we can cover</h2>
            <ul className="mt-6 grid gap-3">
              {service.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Typical deliverables
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">What you receive</h2>
            <div className="mt-6 grid gap-3">
              {service.deliverables.map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-white px-5 py-4 font-medium text-slate-800">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-semibold text-slate-950">Expected business outcomes</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.outcomes.map((outcome) => (
              <div key={outcome} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="font-semibold text-slate-900">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-cyan-700 px-8 py-12 text-white sm:px-12">
          <h2 className="text-3xl font-semibold">Need a focused QA engagement?</h2>
          <p className="mt-3 max-w-2xl text-cyan-50">
            Describe your application, risks and target timeline. We will help identify a practical testing approach.
          </p>
          <Button asChild size="lg" variant="outline" className="mt-7 border-white bg-white text-cyan-800 hover:text-cyan-900">
            <Link href="/contact">Request a QA Consultation</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
