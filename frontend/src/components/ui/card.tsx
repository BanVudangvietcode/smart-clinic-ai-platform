import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: "compact" | "default" | "spacious";
  hoverable?: boolean;
};

const paddingStyles: Record<NonNullable<CardProps["padding"]>, string> = {
  compact: "p-4",
  default: "p-6",
  spacious: "p-8 sm:p-10",
};

export function Card({
  padding = "default",
  hoverable = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)]",
        paddingStyles[padding],
        hoverable &&
          "transition-shadow duration-[var(--duration-fast)] hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
