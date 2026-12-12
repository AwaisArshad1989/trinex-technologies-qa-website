import type { Metadata } from "next";
import { ProjectFilters } from "@/components/projects/project-filters";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "QA Projects" };

export default function ProjectsPage() {
  const publicProjects = projects.filter((project) =>
    project.publicVisibility &&
    project.publicationPermission !== "pending" &&
    project.confidentialityStatus !== "client-confidential",
  );

  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">QA Portfolio</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">Testing evidence and case studies</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Demonstrations are clearly labelled. Professional client work is not shown until details and publication permission are approved.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <ProjectFilters projects={publicProjects} />
      </section>
    </>
  );
}
