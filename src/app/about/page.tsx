import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About the Studio" };

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">About the Studio</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Specialist QA engineering for teams that value reliable releases
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Trinex Technologies is an international-facing Quality Assurance and Test Automation studio focused exclusively on software quality.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Positioning</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">Quality as an engineering discipline</h2>
            <p className="mt-5 leading-8 text-slate-600">
              We help software businesses improve product quality through test strategy, manual and exploratory testing, web and mobile automation, API validation and performance testing.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-2xl font-semibold text-slate-950">Delivery values</h2>
            <ul className="mt-6 grid gap-4 text-slate-700">
              {["Risk-led coverage", "Practical maintainable automation", "Transparent reporting", "Evidence-based recommendations", "Confidential, responsible delivery"].map((value) => (
                <li key={value} className="border-b border-slate-200 pb-4 last:border-0">{value}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Professional background</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">About this studio</h2>
          <p className="mt-5 max-w-3xl leading-8 text-slate-600">
            Final founder biography, approved experience, professional certifications and relevant work history will be added only after owner confirmation. No unverified credentials or claims are published in this version.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-cyan-700 px-8 py-12 text-white">
          <h2 className="text-3xl font-semibold">Start a quality conversation</h2>
          <p className="mt-3 max-w-2xl text-cyan-50">Share your current testing challenge and the outcome you need from the next release.</p>
          <Button asChild size="lg" variant="outline" className="mt-7 border-white bg-white text-cyan-800">
            <Link href="/contact">Discuss Your Project</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
