
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { ChartResponse } from "../../types";

interface ChartsProps {
  chartData: ChartResponse;
}

const Charts = ({ chartData }: ChartsProps) => {
  const convertChartData = (figure: string, chartType: string) => {
    try {
      const parsed = JSON.parse(figure);
      const trace = parsed.data?.[0];

      if (!trace) return [];

      // Categorical bar chart
      if (chartType === "bar") {
        return (trace.x || []).map((label: string, index: number) => ({
          name: String(label),
          value: Number(trace.y?.[index] ?? 0),
        }));
      }

      // Numerical histogram
      if (chartType === "histogram") {
        const values: number[] = (trace.x || [])
          .map(Number)
          .filter((value: number) => Number.isFinite(value));

        if (values.length === 0) return [];

        const min = Math.min(...values);
        const max = Math.max(...values);
        const binCount = 10;
        const binWidth = (max - min) / binCount || 1;

        const bins = Array.from({ length: binCount }, (_, index) => ({
          name: `${(min + index * binWidth).toFixed(1)}`,
          value: 0,
        }));

        values.forEach((value) => {
          const index = Math.min(
            Math.floor((value - min) / binWidth),
            binCount - 1
          );

          bins[index].value++;
        });

        return bins;
      }

      return [];
    } catch {
      return [];
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {chartData.charts.map((chart, index) => {
        const data = convertChartData(chart.figure, chart.chart_type);

        return (
          <div
            key={`${chart.column}-${index}`}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="mb-5 text-lg font-semibold text-slate-800">
              {chart.chart_type === "histogram"
                ? `Distribution of ${chart.column}`
                : `Count of ${chart.column}`}
            </h3>

            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="py-12 text-center text-sm text-slate-500">
                No chart data available.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Charts;
