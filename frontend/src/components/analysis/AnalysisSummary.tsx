import type { DatasetAnalysis } from "../../types";

interface AnalysisSummaryProps {
  analysis: DatasetAnalysis;
}

const AnalysisSummary = ({ analysis }: AnalysisSummaryProps) => {
  const stats = [
    {
      title: "Total Rows",
      value: analysis.analysis.total_rows,
    },
    {
      title: "Total Columns",
      value: analysis.analysis.total_columns,
    },
    {
      title: "Missing Values",
      value: Object.values(analysis.analysis.missing_values).reduce(
        (total, count) => total + count,
        0
      ),
    },
    {
      title: "Duplicate Rows",
      value: analysis.analysis.duplicate_rows,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">{stat.title}</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {stat.value.toLocaleString()}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default AnalysisSummary;