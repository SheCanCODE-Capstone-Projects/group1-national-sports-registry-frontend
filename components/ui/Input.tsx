import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

type InputSize = "sm" | "md" | "lg";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputSize?: InputSize;
  fullWidth?: boolean;
};

const sizeStyles: Record<InputSize, string> = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-3.5 text-sm",
  lg: "min-h-12 px-4 text-base",
};

export default function Input({
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  inputSize = "md",
  fullWidth = true,
  disabled,
  required,
  id,
  className = "",
  ...props
}: InputProps) {
  const uniqueId = useId();
  const generatedId = id ?? `input-${uniqueId}`;
  const messageId = `${generatedId}-message`;

  return (
    <div className={fullWidth ? "w-full" : "w-fit"}>
      {label && (
        <label
          htmlFor={generatedId}
          className="mb-1.5 block text-sm font-medium text-[var(--navy-900)]"
        >
          {label}
          {required && (
            <span className="ml-1 text-[var(--red-700)]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        className={[
          "flex items-center gap-2 rounded-lg border bg-white transition-colors",
          "focus-within:border-[var(--blue-600)] focus-within:ring-2 focus-within:ring-[var(--blue-100)]",
          error
            ? "border-[var(--red-700)] focus-within:ring-[var(--red-100)]"
            : "border-[var(--border)]",
          disabled
            ? "cursor-not-allowed bg-[var(--surface-muted)] opacity-60"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {leftIcon && (
          <span className="ml-3 flex shrink-0 items-center text-[var(--muted)]">
            {leftIcon}
          </span>
        )}

        <input
          id={generatedId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? messageId : undefined}
          className={[
            "w-full min-w-0 rounded-lg bg-transparent text-[var(--foreground)] outline-none",
            "placeholder:text-[var(--muted)] disabled:cursor-not-allowed",
            sizeStyles[inputSize],
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />

        {rightIcon && (
          <span className="mr-3 flex shrink-0 items-center text-[var(--muted)]">
            {rightIcon}
          </span>
        )}
      </div>

      {(error || helperText) && (
        <p
          id={messageId}
          className={[
            "mt-1.5 text-xs",
            error ? "text-[var(--red-700)]" : "text-[var(--muted)]",
          ].join(" ")}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}