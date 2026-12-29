
import { useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ChevronDown, ChevronUp, BarChart3 } from "lucide-react";

import type { ChartResponse } from "../../types";

interface ChartsProps {
  chartData: ChartResponse;
}

const INITIAL_CHARTS = 6;

const Charts = ({ chartData }: ChartsProps) => {
  const [showAll, setShowAll] = useState(false);

  const charts = chartData?.charts || [];

  const visibleCharts = showAll
    ? charts
    : charts.slice(0, INITIAL_CHARTS);

  const convertChartData = (figure: string, chartType: string) => {
    try {
      const parsed = JSON.parse(figure);
      const trace = parsed.data?.[0];

      if (!trace) return [];

      // Categorical bar chart
      if (chartType === "bar") {
        return (trace.x || [])
          .map((label: string, index: number) => ({
            name: String(label),
            value: Number(trace.y?.[index] ?? 0),
          }))
          .filter((item: { name: string; value: number }) =>
            Number.isFinite(item.value)
          )
          .slice(0, 15);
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

        if (min === max) {
          return [{ name: min.toFixed(2), value: values.length }];
        }

        const binWidth = (max - min) / binCount;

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
    } catch (error) {
      console.error("Chart conversion error:", error);
      return [];
    }
  };

  if (charts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 py-12 text-center">
        <BarChart3 size={28} className="text-slate-400" />

        <p className="mt-3 text-sm font-medium text-slate-700">
          No visualizations available
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Charts will appear when suitable columns are detected.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Chart Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Showing {visibleCharts.length} of {charts.length} visualizations
        </p>

        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {charts.length} charts
        </span>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {visibleCharts.map((chart, index) => {
          const data = convertChartData(
            chart.figure,
            chart.chart_type
          );

          const isHistogram = chart.chart_type === "histogram";

          return (
            <div
              key={`${chart.column}-${index}`}
              className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
            >
              {/* Chart Header */}
              <div className="mb-3">
                <h3 className="truncate text-sm font-semibold text-slate-800">
                  {isHistogram
                    ? `${chart.column} Distribution`
                    : `${chart.column} Frequency`}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {isHistogram
                    ? "Numerical value distribution"
                    : "Category-wise comparison"}
                </p>
              </div>

              {/* Chart */}
              {data.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart
                    data={data}
                    margin={{
                      top: 8,
                      right: 8,
                      left: -18,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      stroke="#E2E8F0"
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: 10,
                        fill: "#64748B",
                      }}
                      tickLine={false}
                      axisLine={{ stroke: "#CBD5E1" }}
                      interval="preserveStartEnd"
                      minTickGap={12}
                    />

                    <YAxis
                      tick={{
                        fontSize: 10,
                        fill: "#64748B",
                      }}
                      tickLine={false}
                      axisLine={false}
                      width={45}
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #E2E8F0",
                        fontSize: "12px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      }}
                      cursor={{ fill: "#F1F5F9" }}
                    />

                    <Bar
                      dataKey="value"
                      name={isHistogram ? "Frequency" : "Count"}
                      fill="#3B82F6"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={42}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-[240px] items-center justify-center">
                  <p className="text-sm text-slate-400">
                    No chart data available.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Show More / Less */}
      {charts.length > INITIAL_CHARTS && (
        <div className="flex justify-center border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setShowAll((previous) => !previous)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            {showAll ? (
              <>
                Show Less
                <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show All {charts.length} Charts
                <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Charts;
