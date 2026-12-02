import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11161D] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2DD4BF]/40 hover:shadow-xl hover:shadow-black/40 motion-reduce:transform-none">
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2DD4BF] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary">{project.category}</Badge>
          {project.internshipProject && (
            <Badge variant="outline">Internship Project</Badge>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[#EDF2F7]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-[#67E8F9]"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#8C99A8]">
            {project.shortDescription}
          </p>
        </div>

        {project.architectureNote && (
          <p className="rounded-lg border border-white/10 bg-[#0A0D12] px-3 py-2 font-mono text-xs text-[#99F6E4]">
            Architecture: {project.architectureNote}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#67E8F9] hover:underline"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#EDF2F7] transition-colors hover:border-[#2DD4BF] hover:bg-[#2DD4BF]/10"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}