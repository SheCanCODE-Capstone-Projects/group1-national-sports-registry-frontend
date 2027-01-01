import type { HTMLAttributes, ReactNode } from "react";

type CardPadding = "none" | "sm" | "md" | "lg";

type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
  padding?: CardPadding;
};

const paddingStyles: Record<CardPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-6",
};

export default function Card({
  title,
  description,
  action,
  footer,
  padding = "md",
  children,
  className = "",
  ...props
}: CardProps) {
  const hasHeader = title || description || action;

  return (
    <section
      className={[
        "overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <div className="min-w-0">
            {title && (
              <h2 className="text-base font-semibold text-[var(--navy-900)]">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-sm text-[var(--muted)]">
                {description}
              </p>
            )}
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className={paddingStyles[padding]}>{children}</div>

      {footer && (
        <div className="border-t border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3">
          {footer}
        </div>
      )}
    </section>
  );
}
