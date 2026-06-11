import { Button } from "@/components/ui/Button";

export type TableRow = Record<string, unknown> & { id: string };

export function AdminTable({
  rows,
  columns,
  primaryLabel,
  onEdit,
  onDelete
}: {
  rows: TableRow[];
  columns: string[];
  primaryLabel: string;
  onEdit: (row: TableRow) => void;
  onDelete: (row: TableRow) => void;
}) {
  return (
    <div className="overflow-x-auto border border-neutral-200">
      <table className="min-w-full divide-y divide-neutral-200 text-sm">
        <thead className="bg-neutral-50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
          <tr>
            <th className="px-3 py-3">Item</th>
            {columns.map((column) => (
              <th key={column} className="px-3 py-3">
                {column.replace(/_/g, " ")}
              </th>
            ))}
            <th className="px-3 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 bg-white">
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="min-w-48 px-3 py-3 font-medium">
                {String(row[primaryLabel] ?? row.id)}
              </td>
              {columns.map((column) => (
                <td key={column} className="min-w-32 px-3 py-3 text-neutral-600">
                  {String(row[column] ?? "")}
                </td>
              ))}
              <td className="px-3 py-3">
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    className="min-h-9 px-3 py-1"
                    onClick={() => onEdit(row)}
                  >
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    className="min-h-9 px-3 py-1"
                    onClick={() => onDelete(row)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
