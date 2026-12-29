
import { useState } from "react";
import {
  Database,
  Columns3,
  AlertCircle,
  Copy,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";

import type { DatasetAnalysis } from "../../types";

interface AnalysisSummaryProps {
  analysis: DatasetAnalysis;
}

const INITIAL_ROWS = 6;

const AnalysisSummary = ({ analysis }: AnalysisSummaryProps) => {
  const [showAllNumerical, setShowAllNumerical] = useState(false);
  const [showAllCategorical, setShowAllCategorical] = useState(false);
  const [showAllMissing, setShowAllMissing] = useState(false);

  const data = analysis.analysis;

  const missingColumns = Object.entries(data.missing_values).filter(
    ([, count]) => Number(count) > 0
  );

  const totalMissing = missingColumns.reduce(
    (total, [, count]) => total + Number(count),
    0
  );

  const numericalColumns = Object.entries(data.numerical_statistics);
  const categoricalColumns = Object.entries(data.categorical_statistics);

  const stats = [
    {
      title: "Total Rows",
      value: data.total_rows,
      icon: Database,
    },
    {
      title: "Total Columns",
      value: data.total_columns,
      icon: Columns3,
    },
    {
      title: "Missing Values",
      value: totalMissing,
      icon: AlertCircle,
    },
    {
      title: "Duplicate Rows",
      value: data.duplicate_rows,
      icon: Copy,
    },
  ];

  const formatValue = (value: unknown) => {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return "N/A";
    }

    return Number.isInteger(value)
      ? value.toLocaleString()
      : value.toLocaleString(undefined, {
          maximumFractionDigits: 2,
        });
  };

  const visibleNumerical = showAllNumerical
    ? numericalColumns
    : numericalColumns.slice(0, INITIAL_ROWS);

  const visibleCategorical = showAllCategorical
    ? categoricalColumns
    : categoricalColumns.slice(0, INITIAL_ROWS);

  const visibleMissing = showAllMissing
    ? missingColumns
    : missingColumns.slice(0, INITIAL_ROWS);

  const ExpandButton = ({
    expanded,
    onClick,
    total,
  }: {
    expanded: boolean;
    onClick: () => void;
    total: number;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 transition hover:text-blue-800"
    >
      {expanded ? "Show less" : `Show all ${total}`}
      {expanded ? (
        <ChevronUp size={14} />
      ) : (
        <ChevronDown size={14} />
      )}
    </button>
  );

  return (
    <div className="space-y-6">

      {/* Overview Cards */}
      <section>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <Icon size={17} className="shrink-0 text-slate-400" />
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                  {formatValue(stat.value)}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

      {/* Numerical Statistics */}
      <section className="overflow-hidden rounded-lg border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Numerical Statistics
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Statistical summary of numerical columns
            </p>
          </div>

          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
            {numericalColumns.length} columns
          </span>
        </div>

        {numericalColumns.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Column</th>
                    <th className="px-4 py-3 font-medium">Count</th>
                    <th className="px-4 py-3 font-medium">Mean</th>
                    <th className="px-4 py-3 font-medium">Std</th>
                    <th className="px-4 py-3 font-medium">Min</th>
                    <th className="px-4 py-3 font-medium">Max</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleNumerical.map(([column, values]) => (
                    <tr
                      key={column}
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {column}
                      </td>

                      {["count", "mean", "std", "min", "max"].map(
                        (key) => (
                          <td
                            key={key}
                            className="px-4 py-3 text-slate-600"
                          >
                            {formatValue(
                              (values as Record<string, unknown>)[key]
                            )}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {numericalColumns.length > INITIAL_ROWS && (
              <div className="flex justify-center border-t border-slate-100 p-3">
                <ExpandButton
                  expanded={showAllNumerical}
                  onClick={() =>
                    setShowAllNumerical((previous) => !previous)
                  }
                  total={numericalColumns.length}
                />
              </div>
            )}
          </>
        ) : (
          <p className="p-5 text-sm text-slate-500">
            No numerical columns found.
          </p>
        )}
      </section>

      {/* Categorical Statistics */}
      <section className="overflow-hidden rounded-lg border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Categorical Statistics
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Unique values and most frequent categories
            </p>
          </div>

          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
            {categoricalColumns.length} columns
          </span>
        </div>

        {categoricalColumns.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Column</th>
                    <th className="px-4 py-3 font-medium">
                      Unique Values
                    </th>
                    <th className="px-4 py-3 font-medium">
                      Most Common
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {visibleCategorical.map(([column, values]) => (
                    <tr
                      key={column}
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {column}
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        {formatValue(values.unique_values)}
                      </td>

                      <td className="max-w-[250px] truncate px-4 py-3 text-slate-600">
                        {values.most_common ?? "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {categoricalColumns.length > INITIAL_ROWS && (
              <div className="flex justify-center border-t border-slate-100 p-3">
                <ExpandButton
                  expanded={showAllCategorical}
                  onClick={() =>
                    setShowAllCategorical((previous) => !previous)
                  }
                  total={categoricalColumns.length}
                />
              </div>
            )}
          </>
        ) : (
          <p className="p-5 text-sm text-slate-500">
            No categorical columns found.
          </p>
        )}
      </section>

      {/* Missing Values */}
      <section className="overflow-hidden rounded-lg border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Missing Values
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              Data completeness across columns
            </p>
          </div>

          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
            {missingColumns.length} affected columns
          </span>
        </div>

        {missingColumns.length > 0 ? (
          <>
            <div className="space-y-4 p-4">
              {visibleMissing.map(([column, count]) => {
                const percentage =
                  data.total_rows > 0
                    ? (Number(count) / data.total_rows) * 100
                    : 0;

                return (
                  <div key={column}>
                    <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-700">
                        {column}
                      </span>

                      <span className="text-slate-500">
                        {formatValue(Number(count))} missing ·{" "}
                        {percentage.toFixed(1)}%
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all"
                        style={{
                          width: `${Math.min(percentage, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {missingColumns.length > INITIAL_ROWS && (
              <div className="flex justify-center border-t border-slate-100 p-3">
                <ExpandButton
                  expanded={showAllMissing}
                  onClick={() =>
                    setShowAllMissing((previous) => !previous)
                  }
                  total={missingColumns.length}
                />
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-2 p-4">
            <CheckCircle2 size={18} className="text-green-600" />

            <p className="text-sm text-slate-600">
              No missing values detected in the dataset.
            </p>
          </div>
        )}
      </section>

    </div>
  );
};

export default AnalysisSummary;
