import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = { title: "Discuss Your Project" };

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Project Enquiry</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">Tell us about your QA needs</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Share the application context, QA requirement and target timeline for a focused consultation.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-8">
            <h2 className="text-2xl font-semibold text-slate-950">What to include</h2>
            <ul className="mt-5 grid gap-3 leading-7 text-slate-600">
              <li>Application type and key user workflows</li>
              <li>Required QA service</li>
              <li>Release timeline and priorities</li>
              <li>Budget range, if known</li>
              <li>Any constraints or sensitive areas</li>
            </ul>
          </aside>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-semibold text-slate-950">Project enquiry</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
