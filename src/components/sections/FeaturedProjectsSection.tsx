import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { GitHubContributions } from "@/components/github/GitHubContributions";
import { FadeIn } from "@/components/ui/FadeIn";

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Completed Engineering Projects"
            description="Selected work across Agentic AI, Machine Learning, and Full Stack MERN / Next.js development."
            className="mb-0"
          />

          <Button href="/projects" variant="outline" size="sm">
            All Projects
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <GitHubContributions />
        </FadeIn>
      </Container>
    </section>
  );
}