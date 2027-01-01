import { useId } from "react";
import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type SelectSize = "sm" | "md" | "lg";

type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
  selectSize?: SelectSize;
  fullWidth?: boolean;
};

const sizeStyles: Record<SelectSize, string> = {
  sm: "min-h-9 px-3 pr-9 text-xs",
  md: "min-h-11 px-3.5 pr-10 text-sm",
  lg: "min-h-12 px-4 pr-11 text-base",
};

export default function Select({
  label,
  helperText,
  error,
  placeholder,
  options,
  selectSize = "md",
  fullWidth = true,
  disabled,
  required,
  id,
  className = "",
  ...props
}: SelectProps) {
  const uniqueId = useId();
  const generatedId = id ?? `select-${uniqueId}`;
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

      <div className="relative">
        <select
          id={generatedId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? messageId : undefined}
          className={[
            "w-full appearance-none rounded-lg border bg-white font-medium",
            "text-[var(--navy-900)] outline-none transition-colors",
            "focus:border-[var(--blue-600)] focus:ring-2 focus:ring-[var(--blue-100)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:opacity-60",
            error ? "border-[var(--red-700)]" : "border-[var(--border)]",
            sizeStyles[selectSize],
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
        />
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
