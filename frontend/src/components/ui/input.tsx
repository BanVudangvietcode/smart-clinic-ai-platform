import { cn } from "@/lib/utils/cn";
import { forwardRef, type InputHTMLAttributes } from "react";

type InputState = "default" | "error" | "success";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: string;
  state?: InputState;
  hint?: string;
};

const stateStyles: Record<InputState, string> = {
  default:
    "border-[var(--color-border)] bg-[var(--color-canvas)] focus:border-[var(--color-text-primary)]",
  error:
    "border-[#E89A9D] bg-[var(--color-pastel-red-bg)] focus:border-[var(--color-pastel-red-text)]",
  success:
    "border-[#AFCFA9] bg-[var(--color-pastel-green-bg)] focus:border-[var(--color-pastel-green-text)]",
};

const hintStyles: Record<InputState, string> = {
  default: "text-[var(--color-text-muted)]",
  error: "text-[var(--color-pastel-red-text)]",
  success: "text-[var(--color-pastel-green-text)]",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, state = "default", hint, className, id, ...props }, ref) {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        <label
          className="text-sm font-medium text-[var(--color-text-body)]"
          htmlFor={inputId}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-11 w-full rounded-[var(--radius-md)] border px-3 text-sm text-[var(--color-text-primary)] outline-none transition-colors duration-[var(--duration-fast)] placeholder:text-[var(--color-text-muted)]",
            stateStyles[state],
            className,
          )}
          aria-invalid={state === "error"}
          {...props}
        />
        {hint ? (
          <p className={cn("text-sm", hintStyles[state])}>{hint}</p>
        ) : null}
      </div>
    );
  },
);
