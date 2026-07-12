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
    "border-border bg-canvas focus:border-text-primary",
  error:
    "border-[#E89A9D] bg-pastel-red-bg focus:border-pastel-red-text",
  success:
    "border-[#AFCFA9] bg-pastel-green-bg focus:border-pastel-green-text",
};

const hintStyles: Record<InputState, string> = {
  default: "text-text-muted",
  error: "text-pastel-red-text",
  success: "text-pastel-green-text",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, state = "default", hint, className, id, ...props }, ref) {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        <label
          className="text-sm font-medium text-text-body"
          htmlFor={inputId}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-11 w-full rounded-[var(--radius-md)] border px-3 text-sm text-text-primary outline-none transition-colors duration-[var(--duration-fast)] placeholder:text-text-muted",
            stateStyles[state],
            className,
          )}
          aria-invalid={state === "error"}
          {...props}
        />
        {hint ? (
          <p
            className={cn("text-sm", state !== "error" && hintStyles[state])}
            style={
              state === "error"
                ? { color: "#E53E3E", fontStyle: "italic" }
                : state === "success"
                  ? { fontStyle: "normal" }
                  : undefined
            }
          >
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);
