
import type { DatasetAnalysis } from "../../types";

interface AnalysisSummaryProps {
  analysis: DatasetAnalysis;
}

const AnalysisSummary = ({ analysis }: AnalysisSummaryProps) => {
  const data = analysis.analysis;

  const totalMissing = Object.values(data.missing_values).reduce(
    (total, count) => total + count,
    0
  );

  const stats = [
    { title: "Total Rows", value: data.total_rows },
    { title: "Total Columns", value: data.total_columns },
    { title: "Missing Values", value: totalMissing },
    { title: "Duplicate Rows", value: data.duplicate_rows },
  ];

  const numericalColumns = Object.entries(
    data.numerical_statistics
  );

  const categoricalColumns = Object.entries(
    data.categorical_statistics
  );

  const formatValue = (value: number) => {
    return Number.isFinite(value) ? value.toFixed(2) : "N/A";
  };

  return (
    <div className="space-y-8">

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-500">
              {stat.title}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {stat.value.toLocaleString()}
            </h2>
          </div>
        ))}
      </div>

      {/* Numerical Statistics */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-lg font-semibold text-slate-900">
          Numerical Statistics
        </h3>

        {numericalColumns.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Column</th>
                  <th className="p-3">Count</th>
                  <th className="p-3">Mean</th>
                  <th className="p-3">Std</th>
                  <th className="p-3">Min</th>
                  <th className="p-3">Max</th>
                </tr>
              </thead>

              <tbody>
                {numericalColumns.map(([column, values]) => (
                  <tr
                    key={column}
                    className="border-t border-slate-100"
                  >
                    <td className="p-3 font-medium text-slate-800">
                      {column}
                    </td>

                    {["count", "mean", "std", "min", "max"].map(
                      (key) => {
                        const value = values[key];

                        return (
                          <td
                            key={key}
                            className="p-3 text-slate-600"
                          >
                            {typeof value === "number"
                              ? formatValue(value)
                              : "N/A"}
                          </td>
                        );
                      }
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            No numerical columns found.
          </p>
        )}
      </div>

      {/* Categorical Statistics */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-lg font-semibold text-slate-900">
          Categorical Statistics
        </h3>

        {categoricalColumns.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Column</th>
                  <th className="p-3">Unique Values</th>
                  <th className="p-3">Most Common</th>
                </tr>
              </thead>

              <tbody>
                {categoricalColumns.map(([column, values]) => (
                  <tr
                    key={column}
                    className="border-t border-slate-100"
                  >
                    <td className="p-3 font-medium text-slate-800">
                      {column}
                    </td>

                    <td className="p-3 text-slate-600">
                      {values.unique_values}
                    </td>

                    <td className="p-3 text-slate-600">
                      {values.most_common ?? "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            No categorical columns found.
          </p>
        )}
      </div>

      {/* Missing Values */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-lg font-semibold text-slate-900">
          Missing Values Analysis
        </h3>

        <div className="space-y-4">
          {Object.entries(data.missing_values).map(
            ([column, count]) => {
              const percentage =
                data.total_rows > 0
                  ? (count / data.total_rows) * 100
                  : 0;

              return (
                <div key={column}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {column}
                    </span>

                    <span className="text-slate-500">
                      {count} missing ({percentage.toFixed(1)}%)
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>

    </div>
  );
};

export default AnalysisSummary;
