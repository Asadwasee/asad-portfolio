import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "primary" | "secondary" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-white/5 text-[#C9D3DE] border-white/15",
  primary: "bg-[#2DD4BF]/15 text-[#99F6E4] border-[#2DD4BF]/30",
  secondary: "bg-[#67E8F9]/10 text-[#A5F3FC] border-[#67E8F9]/30",
  outline: "bg-transparent text-[#8C99A8] border-white/15",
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