type RoutePlaceholderProps = {
  title: string;
  description: string;
};

export default function RoutePlaceholder({
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <section className="space-y-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue-700)]">
          Rwanda National Sports Registry
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[var(--navy-950)] sm:text-3xl">
          {title}
        </h1>
      </div>

      <p className="max-w-2xl text-sm leading-6 text-[var(--muted)]">
        {description}
      </p>
    </section>
  );
}
