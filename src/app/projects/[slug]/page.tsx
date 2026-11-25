import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { getAllProjectSlugs, getProjectBySlug } from "@/data/projects";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${PERSONAL_INFO.name}`,
    };
  }

  return {
    title: `${project.title} | ${PERSONAL_INFO.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>

          <Button
            href={project.githubUrl}
            target="_blank"
            variant="primary"
            size="sm"
          >
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </div>

        <article className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-10 space-y-8">
          <header className="space-y-4 border-b border-slate-800 pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{project.category}</Badge>
              <Badge variant="primary">Completed</Badge>
              {project.internshipProject && (
                <Badge variant="outline">Developed During Internship</Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {project.title}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-[#94A3B8]">
              {project.shortDescription}
            </p>

            {project.architectureNote && (
              <div className="rounded-xl border border-slate-800 bg-[#090D16] px-4 py-3">
                <span className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                  Main Workflow Architecture
                </span>
                <p className="mt-1 font-mono text-sm text-[#C4B5FD]">
                  {project.architectureNote}
                </p>
              </div>
            )}
          </header>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Implemented Highlights */}
            <section className="space-y-4 lg:col-span-2">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Key Implemented Features
              </h2>
              <ul className="space-y-3 text-sm text-[#94A3B8]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technology Stack & Repository */}
            <aside className="space-y-6 rounded-xl border border-slate-800 bg-[#090D16] p-6 h-fit">
              <div className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-800 pt-4 text-xs text-[#94A3B8]">
                <p>Status: Completed</p>
                <p>Source Code: Available on GitHub</p>
              </div>

              <Button
                href={project.githubUrl}
                target="_blank"
                variant="outline"
                className="w-full"
              >
                Open GitHub Repository
                <ExternalLink className="h-4 w-4" />
              </Button>
            </aside>
          </div>
        </article>
      </Container>
    </main>
  );
}