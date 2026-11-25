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
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}