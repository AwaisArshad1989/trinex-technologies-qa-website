import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex min-h-72 flex-col rounded-xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">{project.domain}</p>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {project.projectType === "demonstration" ? "Demonstration" : "Professional"}
        </span>
      </div>
      <h2 className="mt-5 text-2xl font-semibold text-slate-950">{project.title}</h2>
      <p className="mt-3 flex-1 leading-7 text-slate-600">{project.shortDescription}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.testTypes.slice(0, 3).map((item) => (
          <span key={item} className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600">{item}</span>
        ))}
      </div>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700"
      >
        Read case study
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}
