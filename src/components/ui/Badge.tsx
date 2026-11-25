import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "primary" | "secondary" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-slate-800/80 text-slate-200 border-slate-700/80",
  primary: "bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/30",
  secondary: "bg-[#38BDF8]/10 text-[#7DD3FC] border-[#38BDF8]/30",
  outline: "bg-transparent text-[#94A3B8] border-slate-700",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}