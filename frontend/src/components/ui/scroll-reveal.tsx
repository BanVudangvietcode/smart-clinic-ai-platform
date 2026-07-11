"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type ScrollRevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  /** Stagger index for cascade delays (0-based). */
  index?: number;
  /** IntersectionObserver threshold (0–1). */
  threshold?: number;
};

export function ScrollReveal({
  children,
  index = 0,
  threshold = 0.15,
  className,
  style,
  ...props
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.remove("reveal-hidden");
          element.classList.add("reveal-visible");
          observer.unobserve(element);
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={cn("reveal-hidden", className)}
      style={{ "--stagger-index": index, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  );
}
