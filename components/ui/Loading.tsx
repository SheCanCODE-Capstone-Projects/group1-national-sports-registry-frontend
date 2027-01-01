import { LoaderCircle } from "lucide-react";

type LoadingProps = {
  message?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
};

const sizeStyles = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-9 w-9",
};

export default function Loading({
  message = "Loading...",
  size = "md",
  fullScreen = false,
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex flex-col items-center justify-center gap-3 text-[var(--muted)]",
        fullScreen ? "min-h-[60vh] w-full" : "py-6",
      ].join(" ")}
    >
      <LoaderCircle
        className={`${sizeStyles[size]} animate-spin text-[var(--blue-600)]`}
        aria-hidden="true"
      />

      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
