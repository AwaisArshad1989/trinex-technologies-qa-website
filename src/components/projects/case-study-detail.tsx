import Link from "next/link";
import { Check } from "lucide-react";
import type { Project } from "@/types/project";
import { Button } from "@/components/ui/button";

function DetailList({ items, emptyText }: { items: string[]; emptyText?: string }) {
  if (items.length === 0) {
    return <p className="mt-4 text-slate-500">{emptyText ?? "Owner-supplied detail pending."}</p>;
  }
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-slate-700">
          <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyDetail({ project }: { project: Project }) {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            {project.projectType === "demonstration" ? "QA Demonstration" : "Professional Case Study"}
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{project.shortDescription}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              ["Domain", project.domain],
              ["Platform", project.platform],
              ["Category", project.category],
            ].map(([label, value]) => (
              <span key={label} className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200">
                {label}: {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Project overview</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">Business context</h2>
            <p className="mt-5 leading-8 text-slate-600">{project.overview}</p>
            <h3 className="mt-8 text-xl font-semibold text-slate-950">Business problem</h3>
            <p className="mt-3 leading-7 text-slate-600">{project.businessProblem}</p>
          </div>
          <aside className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-950">Project facts</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <div><dt className="text-slate-500">Project type</dt><dd className="mt-1 font-semibold text-slate-900">{project.projectType === "demonstration" ? "Sanitised demonstration" : "Professional experience"}</dd></div>
              <div><dt className="text-slate-500">Publication status</dt><dd className="mt-1 font-semibold text-slate-900">{project.publicVisibility ? "Approved for publication" : "Not public"}</dd></div>
              <div><dt className="text-slate-500">Confidentiality</dt><dd className="mt-1 font-semibold text-slate-900">{project.confidentialityStatus}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">Testing scope</h2>
              <DetailList items={project.scope} />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">Responsibilities</h2>
              <DetailList items={project.responsibilities} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-semibold text-slate-950">QA approach and technology</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-xl font-semibold text-slate-950">Test approach</h3>
            <DetailList items={project.testingApproach} />
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-xl font-semibold text-slate-950">Tools and test types</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.testTypes.map((item) => <span key={item} className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-700">{item}</span>)}
            </div>
            {project.automationFramework && <p className="mt-5 text-sm leading-6 text-slate-600"><strong>Automation:</strong> {project.automationFramework}</p>}
            <p className="mt-3 text-sm leading-6 text-slate-600"><strong>Technology:</strong> {project.technologies.join(", ")}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-semibold text-slate-950">Evidence</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Missing screenshots, recordings and reports are identified rather than replaced with fabricated assets.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {project.screenshots.map((media) => (
              <div key={media.title} className="flex min-h-44 items-end rounded-xl border border-dashed border-slate-300 bg-white p-5">
                <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">Screenshot placeholder</p><p className="mt-2 font-semibold text-slate-800">{media.title}</p></div>
              </div>
            ))}
            {project.reports.map((media) => (
              <div key={media.title} className="flex min-h-44 items-end rounded-xl border border-dashed border-slate-300 bg-white p-5">
                <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">Report placeholder</p><p className="mt-2 font-semibold text-slate-800">{media.title}</p></div>
              </div>
            ))}
            {project.videos.length === 0 && (
              <div className="flex min-h-44 items-end rounded-xl border border-dashed border-slate-300 bg-white p-5">
                <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">Screen recording</p><p className="mt-2 font-semibold text-slate-800">Owner-supplied recording pending</p></div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Verified outcomes</h2>
            <DetailList items={project.verifiedResults} emptyText="No verified result or metric has been supplied." />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Lessons and challenges</h2>
            <DetailList items={[...project.lessonsLearned, ...project.challengesAndSolutions]} emptyText="Owner-supplied detail pending." />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-2xl bg-cyan-700 px-8 py-12 text-white">
            <h2 className="text-3xl font-semibold">Have a similar QA challenge?</h2>
            <p className="mt-3 max-w-2xl text-cyan-50">Discuss the scope, constraints and release outcome you need to achieve.</p>
            <Button asChild size="lg" variant="outline" className="mt-7 border-white bg-white text-cyan-800">
              <Link href="/contact">Request a QA Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
