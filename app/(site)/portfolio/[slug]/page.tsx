import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "پروژه یافت نشد" };
  return {
    title: `${project.title} | نمونه‌کار`,
    description: `${project.industry} — ${project.services.join("، ")}`,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CaseStudy slug={slug} />;
}
