import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

type BadgeVariant = "green" | "blue" | "red" | "yellow" | "neutral";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const variantStyles: Record<BadgeVariant, string> = {
  green:
    "bg-[var(--color-pastel-green-bg)] text-[var(--color-pastel-green-text)]",
  blue:
    "bg-[var(--color-pastel-blue-bg)] text-[var(--color-pastel-blue-text)]",
  red:
    "bg-[var(--color-pastel-red-bg)] text-[var(--color-pastel-red-text)]",
  yellow:
    "bg-[var(--color-pastel-yellow-bg)] text-[var(--color-pastel-yellow-text)]",
  neutral:
    "bg-[var(--color-surface-warm)] text-[var(--color-text-secondary)]",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em]",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
