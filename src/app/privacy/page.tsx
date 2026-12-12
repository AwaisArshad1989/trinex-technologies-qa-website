import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Trinex Technologies handles project enquiry information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Privacy</p>
      <h1 className="mt-4 text-4xl font-semibold text-slate-950">Privacy Notice</h1>
      <div className="mt-8 grid gap-6 leading-8 text-slate-700">
        <p>
          This notice describes the current project-enquiry process. Replace it with approved legal wording before production launch.
        </p>
        <section>
          <h2 className="text-xl font-semibold text-slate-950">Information submitted</h2>
          <p className="mt-2">
            The enquiry form may collect your name, business email, company, required service, budget range, project description and preferred timeline.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-950">Use of information</h2>
          <p className="mt-2">
            Submitted information is used to review and respond to a potential QA engagement. The MVP does not intentionally store enquiries in a database.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-950">Email processing</h2>
          <p className="mt-2">
            When configured, enquiry details are processed by Resend and delivered to the approved Trinex Technologies business inbox. Provider retention should be reviewed before launch.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-950">Analytics and records</h2>
          <p className="mt-2">
            No analytics or enquiry database is enabled in the MVP. Server and email providers may maintain operational logs as part of their own services.
          </p>
        </section>
      </div>
    </article>
  );
}
