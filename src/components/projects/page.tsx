import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, getProjectCategories } from "@/data/projects";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Projects | ${PERSONAL_INFO.name}`,
  description:
    "Completed full-stack MERN, Next.js, Machine Learning, and Agentic AI projects by Asad Waseem.",
};

interface ProjectsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { category } = await searchParams;
  const categories = getProjectCategories();
  const activeCategory =
    category && categories.includes(category) ? category : "All";

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <main className="py-16 sm:py-20">
      <Container>
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeading
          eyebrow="All Projects"
          title="Completed Engineering Portfolio"
          description="Browse all four completed projects across Agentic AI, Machine Learning, and Full Stack web development. All projects link directly to their GitHub repositories."
        />

        {/* Category Filter Links */}
        <div
          role="navigation"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <Link
            href="/projects"
            className={cn(
              "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
              activeCategory === "All"
                ? "border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F8FAFC]"
                : "border-slate-800 bg-[#111827] text-[#94A3B8] hover:border-slate-700 hover:text-[#F8FAFC]"
            )}
          >
            All ({PROJECTS.length})
          </Link>

          {categories.map((cat) => {
            const count = PROJECTS.filter((p) => p.category === cat).length;
            const isSelected = activeCategory === cat;

            return (
              <Link
                key={cat}
                href={`/projects?category=${encodeURIComponent(cat)}`}
                className={cn(
                  "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isSelected
                    ? "border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F8FAFC]"
                    : "border-slate-800 bg-[#111827] text-[#94A3B8] hover:border-slate-700 hover:text-[#F8FAFC]"
                )}
              >
                {cat} ({count})
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </main>
  );
}