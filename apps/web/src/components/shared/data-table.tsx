import type { ReactNode } from "react";

export type DataTableColumn<T> = {
  header: string;
  accessor: keyof T | ((row: T) => ReactNode);
  className?: string;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  data: T[];
  emptyMessage?: string;
};

export function DataTable<T extends { id: string }>({
  columns,
  data,
  emptyMessage = "Nenhum registro encontrado.",
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-muted">
            <tr>
              {columns.map((column) => (
                <th key={column.header} className="px-4 py-3">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.length > 0 ? (
              data.map((row) => (
                <tr key={row.id} className="text-slate-700">
                  {columns.map((column) => {
                    const value =
                      typeof column.accessor === "function"
                        ? column.accessor(row)
                        : row[column.accessor];

                    return (
                      <td
                        key={`${row.id}-${column.header}`}
                        className={cnCell(column.className)}
                      >
                        {value as ReactNode}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function cnCell(className?: string) {
  return ["px-4 py-4 align-middle", className].filter(Boolean).join(" ");
}
