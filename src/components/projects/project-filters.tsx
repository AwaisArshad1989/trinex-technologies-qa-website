"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/types/project";
import { ProjectCard } from "@/components/projects/project-card";

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [domain, setDomain] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [capability, setCapability] = useState("All");

  const domains = useMemo(() => ["All", ...new Set(projects.map((project) => project.domain))], [projects]);
  const platforms = useMemo(() => ["All", ...new Set(projects.map((project) => project.platform))], [projects]);
  const capabilities = useMemo(
    () => ["All", ...new Set(projects.flatMap((project) => project.testTypes))],
    [projects],
  );

  const filtered = projects.filter((project) =>
    (domain === "All" || project.domain === domain) &&
    (platform === "All" || project.platform === platform) &&
    (capability === "All" || project.testTypes.includes(capability)),
  );

  return (
    <>
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-3">
        <label className="text-sm font-semibold text-slate-700">
          Domain
          <select className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5" value={domain} onChange={(event) => setDomain(event.target.value)}>
            {domains.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Platform
          <select className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5" value={platform} onChange={(event) => setPlatform(event.target.value)}>
            {platforms.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">
          QA capability
          <select className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5" value={capability} onChange={(event) => setCapability(event.target.value)}>
            {capabilities.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
          No projects match these filters.
        </div>
      )}
    </>
  );
}
