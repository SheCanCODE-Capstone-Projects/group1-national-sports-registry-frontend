import type { ReactNode } from "react";

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  render?: (row: T, index: number) => ReactNode;
  className?: string;
  headerClassName?: string;
  align?: "left" | "center" | "right";
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey?: (row: T, index: number) => string | number;
  emptyMessage?: string;
  className?: string;
};

export default function Table<T>({
  columns,
  data,
  getRowKey,
  emptyMessage = "No records found.",
  className = "",
}: TableProps<T>) {
  const alignmentStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div
      className={[
        "w-full overflow-x-auto rounded-lg border border-[var(--border)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <table className="w-full min-w-full border-collapse text-sm">
        <thead className="bg-[var(--surface-muted)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={[
                  "whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]",
                  alignmentStyles[column.align ?? "left"],
                  column.headerClassName ?? "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={getRowKey ? getRowKey(row, index) : index}
                className="transition-colors hover:bg-[var(--surface-muted)]"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={[
                      "px-4 py-3 text-[var(--foreground)]",
                      alignmentStyles[column.align ?? "left"],
                      column.className ?? "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {column.render
                      ? column.render(row, index)
                      : String(
                          (row as Record<string, unknown>)[column.key] ?? "—",
                        )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="px-4 py-10 text-center text-sm text-[var(--muted)]"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
