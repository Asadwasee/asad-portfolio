import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:shadow-lg hover:shadow-black/30 motion-reduce:transform-none">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary">{project.category}</Badge>
          {project.internshipProject && (
            <Badge variant="outline">Internship Project</Badge>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[#F8FAFC]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-[#38BDF8]"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
            {project.shortDescription}
          </p>
        </div>

        {project.architectureNote && (
          <p className="rounded-lg border border-slate-800 bg-[#090D16] px-3 py-2 font-mono text-xs text-[#C4B5FD]">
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

      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:underline"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}