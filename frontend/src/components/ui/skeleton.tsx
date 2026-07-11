import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-[var(--radius-md)] bg-[var(--color-surface-warm)]",
        className,
      )}
      aria-hidden="true"
      {...props}
    />
  );
}
