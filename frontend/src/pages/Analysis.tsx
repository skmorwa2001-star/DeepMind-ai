
import { useEffect, useState } from "react";
import {
  Database,
  FileSpreadsheet,
  BarChart3,
  Sparkles,
} from "lucide-react";

import { useDataset } from "../context/DatasetContext";

import {
  getDatasetPreview,
  getDatasetAnalysis,
  getDatasetCharts,
} from "../services/api";

import DataTable from "../components/dataset/DataTable";
import AnalysisSummary from "../components/analysis/AnalysisSummary";
import Charts from "../components/analysis/Charts";
import Insights from "../components/ai/Insights";
import Chatbot from "../components/ai/Chatbot";

import type {
  DatasetPreview,
  DatasetAnalysis,
  ChartResponse,
} from "../types";

const Analysis = () => {
  const { dataset } = useDataset();

  const [preview, setPreview] = useState<DatasetPreview | null>(null);
  const [analysis, setAnalysis] = useState<DatasetAnalysis | null>(null);
  const [chartData, setChartData] = useState<ChartResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dataset) return;

    const loadAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const [previewResult, analysisResult, chartsResult] =
          await Promise.all([
            getDatasetPreview(dataset.dataset_id),
            getDatasetAnalysis(dataset.dataset_id),
            getDatasetCharts(dataset.dataset_id),
          ]);

        setPreview(previewResult);
        setAnalysis(analysisResult);
        setChartData(chartsResult);
      } catch (err) {
        console.error("Analysis loading error:", err);
        setError("Unable to load dataset analysis.");
      } finally {
        setLoading(false);
      }
    };

    loadAnalysis();
  }, [dataset]);

  return (
    <div className="mx-auto max-w-[1500px] space-y-8">

      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-blue-600">
          <Sparkles size={16} />
          Data Intelligence
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          Analysis Workspace
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Explore your dataset, statistics, and visualizations.
        </p>
      </div>

      {!dataset ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <Database size={42} className="text-slate-300" />

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            No Dataset Selected
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Upload a dataset from the Datasets page to begin analysis.
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="text-blue-600" size={26} />

              <div>
                <h2 className="font-semibold text-slate-900">
                  {dataset.filename}
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                  {dataset.total_rows} rows · {dataset.total_columns} columns
                </p>
              </div>
            </div>
          </div>

          {loading && (
            <div className="rounded-xl border bg-white p-8 text-center">
              Loading dataset analysis...
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              {preview && (
                <section className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    Dataset Preview
                  </h2>
                  <DataTable dataset={preview} />
                </section>
              )}

              {analysis && (
                <section className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    Automated Data Analysis
                  </h2>
                  <AnalysisSummary analysis={analysis} />
                </section>
              )}

              {chartData && (
                <section className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    <span className="inline-flex items-center gap-2">
                      <BarChart3 size={21} />
                      Data Visualization
                    </span>
                  </h2>
                  <Charts chartData={chartData} />
                </section>
              )}

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  AI Insights
                </h2>
                <Insights datasetId={dataset.dataset_id} />
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Ask Your Data
                </h2>
                <Chatbot datasetId={dataset.dataset_id} />
              </section>
            </>
          )}
        </>
      )}

    </div>
  );
};

export default Analysis;
