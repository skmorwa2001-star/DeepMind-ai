
import {
  FileSpreadsheet,
  Rows3,
  Columns3,
} from "lucide-react";

import type { DatasetPreview } from "../../types";

interface DataTableProps {
  dataset: DatasetPreview;
}

const DataTable = ({ dataset }: DataTableProps) => {
  const preview = dataset.preview || [];
  const columns = dataset.columns || [];

  const formatCell = (value: unknown) => {
    if (value === null || value === undefined || value === "") {
      return "-";
    }

    if (typeof value === "number") {
      return value.toLocaleString(undefined, {
        maximumFractionDigits: 4,
      });
    }

    return String(value);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
            <FileSpreadsheet
              size={19}
              className="text-emerald-600"
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-800">
              {dataset.filename}
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Dataset preview
            </p>
          </div>
        </div>

        {/* Dataset Information */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Rows3 size={14} />
            <span>
              {dataset.total_rows.toLocaleString()} rows
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Columns3 size={14} />
            <span>
              {dataset.total_columns} columns
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      {columns.length > 0 && preview.length > 0 ? (
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full min-w-max border-collapse text-left text-xs">

            {/* Sticky Header */}
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr>
                <th className="sticky left-0 z-20 w-12 border-b border-r border-slate-200 bg-slate-50 px-3 py-3 text-center font-semibold text-slate-500">
                  #
                </th>

                {columns.map((column) => (
                  <th
                    key={column}
                    className="max-w-[220px] whitespace-nowrap border-b border-slate-200 px-4 py-3 font-semibold text-slate-600"
                    title={column}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {preview.map((row, index) => (
                <tr
                  key={index}
                  className="transition-colors hover:bg-blue-50/60"
                >
                  <td className="sticky left-0 z-[1] border-b border-r border-slate-100 bg-white px-3 py-2.5 text-center tabular-nums text-slate-400">
                    {index + 1}
                  </td>

                  {columns.map((column) => {
                    const value = formatCell(row[column]);

                    return (
                      <td
                        key={column}
                        className="max-w-[220px] truncate border-b border-slate-100 px-4 py-2.5 text-slate-600"
                        title={value}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-4 py-12 text-center">
          <FileSpreadsheet
            size={30}
            className="mx-auto text-slate-300"
          />

          <p className="mt-3 text-sm font-medium text-slate-700">
            No preview data available
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Upload a dataset containing valid rows and columns.
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/70 px-4 py-2.5">
        <p className="text-xs text-slate-500">
          Showing {preview.length} of{" "}
          {dataset.total_rows.toLocaleString()} records
        </p>

        <p className="text-xs text-slate-400">
          Scroll horizontally to view all columns
        </p>
      </div>
    </div>
  );
};

export default DataTable;
