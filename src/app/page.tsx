import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Search, SlidersHorizontal, TestTube2, FileChartColumn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "QA Engineering & Test Automation",
  description:
    "Trinex Technologies helps software teams improve product quality, accelerate releases and reduce testing effort.",
};

const processSteps = [
  ["Discover", "Understand product context, users and release goals."],
  ["Assess", "Identify risk areas and existing quality gaps."],
  ["Plan", "Define coverage, tools and measurable expectations."],
  ["Test / Automate", "Execute focused testing and build maintainable automation."],
  ["Report", "Share findings, evidence and practical recommendations."],
  ["Improve", "Refine coverage and quality practices with the team."],
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Specialist QA Engineering Studio
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Build Better Software. Deliver Quality with Confidence.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Trinex Technologies helps software teams improve product quality, accelerate releases and reduce testing effort through expert QA engineering, intelligent test automation, API validation and performance testing.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">Discuss Your Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-slate-700 bg-transparent text-white hover:border-cyan-400 hover:text-cyan-300">
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span className="text-sm font-medium text-slate-300">Quality engineering overview</span>
            </div>
            <div className="mt-5 grid gap-4">
              {[
                ["Risk-led testing", "Focus effort where failures matter most"],
                ["Automation coverage", "Build reusable, maintainable suites"],
                ["Release reporting", "Turn test evidence into clear decisions"],
              ].map(([title, description]) => (
                <div key={title} className="rounded-lg border border-slate-800 bg-slate-950 px-5 py-4">
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-1 text-sm text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">QA capabilities</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            One QA partner across strategy, automation and delivery
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Proof of capability</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Evidence-led QA case studies</h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600">
            The portfolio will distinguish professional engagements from demonstrations and publish only approved details.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["SPEETAR", "Healthcare / Telemedicine", "Web and mobile testing evidence pending owner approval"],
              ["STC", "Fintech / Transaction Management", "Mobile and end-to-end validation evidence pending approval"],
              ["Eploy", "Workforce Management", "Platform testing and ACCELQ evidence pending approval"],
            ].map(([title, domain, status]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">{domain}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{status}</p>
              </article>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/projects">Explore the QA Portfolio <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Why Trinex</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">A practical quality mindset</h2>
            <ul className="mt-7 grid gap-5">
              {[
                ["Quality first", "Testing decisions begin with product risks and business impact."],
                ["Automation with purpose", "Automate stable, valuable workflows rather than creating brittle suites."],
                ["Transparent reporting", "Share clear evidence, defects and release recommendations."],
                ["Collaborative delivery", "Work with development and product teams instead of testing in isolation."],
              ].map(([title, description]) => (
                <li key={title} className="flex gap-4">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-cyan-700" />
                  <div><p className="font-semibold text-slate-900">{title}</p><p className="mt-1 text-slate-600">{description}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Delivery process</p>
            <ol className="mt-7 grid gap-4">
              {processSteps.map(([title, description], index) => (
                <li key={title} className="grid grid-cols-[36px_1fr] gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-700 text-xs font-bold text-cyan-300">{index + 1}</span>
                  <div><p className="font-semibold">{title}</p><p className="mt-1 text-sm text-slate-400">{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Technology expertise</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Search, "Strategy", "Risk analysis, test design, quality gates"],
              [TestTube2, "Automation", "Selenium, Java, Playwright, Appium"],
              [SlidersHorizontal, "Validation", "Postman, REST, integration workflows"],
              [FileChartColumn, "Performance", "JMeter, workload and metrics analysis"],
            ].map(([Icon, title, description]) => {
              const CapabilityIcon = Icon as typeof Search;
              return (
                <div key={title as string} className="rounded-lg bg-white p-5 ring-1 ring-slate-200">
                  <CapabilityIcon className="h-5 w-5 text-cyan-700" />
                  <p className="mt-4 font-semibold text-slate-900">{title as string}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-cyan-700 px-8 py-12 text-white sm:px-12">
          <h2 className="text-3xl font-semibold">Make your next release more predictable.</h2>
          <p className="mt-3 max-w-2xl text-cyan-50">
            Start with a QA assessment, a focused automation project or an ongoing testing partnership.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="outline" className="border-white bg-white text-cyan-800">
              <Link href="/contact">Discuss Your QA Needs</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-cyan-300 bg-transparent text-white">
              <Link href="/services">View Engagement Options</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
