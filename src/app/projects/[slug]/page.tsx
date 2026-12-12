import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/projects/case-study-detail";
import { projects } from "@/content/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects
    .filter((project) =>
      project.publicVisibility &&
      project.publicationPermission !== "pending" &&
      project.confidentialityStatus !== "client-confidential",
    )
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) =>
    item.slug === slug &&
    item.publicVisibility &&
    item.publicationPermission !== "pending" &&
    item.confidentialityStatus !== "client-confidential",
  );

  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) =>
    item.slug === slug &&
    item.publicVisibility &&
    item.publicationPermission !== "pending" &&
    item.confidentialityStatus !== "client-confidential",
  );

  if (!project) notFound();
  return <CaseStudyDetail project={project} />;
}
