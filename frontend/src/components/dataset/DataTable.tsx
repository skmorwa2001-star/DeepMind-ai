import type { DatasetPreview } from "../../types";

interface DataTableProps {
  dataset: DatasetPreview;
}

const DataTable = ({ dataset }: DataTableProps) => {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Dataset Preview
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {dataset.filename} · {dataset.total_rows} rows ·{" "}
          {dataset.total_columns} columns
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              {dataset.columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-5 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {dataset.preview.map((row, index) => (
              <tr key={index} className="border-t border-slate-100">
                {dataset.columns.map((column) => (
                  <td key={column} className="whitespace-nowrap px-5 py-3 text-slate-700">
                    {String(row[column] ?? "-")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
        Showing first {dataset.preview.length} records
      </div>
    </div>
  );
};

export default DataTable;