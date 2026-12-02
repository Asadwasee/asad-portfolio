import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <p className="mb-3 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-widest text-[#2DD4BF]">
        <span aria-hidden="true" className="h-px w-8 bg-[#2DD4BF]/60" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-[#EDF2F7] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#8C99A8] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}