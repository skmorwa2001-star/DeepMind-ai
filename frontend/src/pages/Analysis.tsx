
import { useEffect, useState } from "react";
import type { ElementType } from "react";

import {
  Database,
  FileSpreadsheet,
  BarChart3,
  BrainCircuit,
  MessageSquare,
  AlertCircle,
  Loader2,
  RefreshCw,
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

interface SectionHeaderProps {
  title: string;
  description: string;
  icon: ElementType;
}

const SectionHeader = ({
  title,
  description,
  icon: Icon,
}: SectionHeaderProps) => (
  <div className="mb-4 flex items-start gap-3">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
      <Icon size={18} />
    </div>

    <div>
      <h2 className="text-base font-semibold text-slate-900">
        {title}
      </h2>
      <p className="mt-0.5 text-sm text-slate-500">
        {description}
      </p>
    </div>
  </div>
);

const Analysis = () => {
  const { dataset } = useDataset();

  const [preview, setPreview] = useState<DatasetPreview | null>(null);
  const [analysis, setAnalysis] = useState<DatasetAnalysis | null>(null);
  const [chartData, setChartData] = useState<ChartResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const datasetId = dataset?.dataset_id;

    if (!datasetId) {
      setPreview(null);
      setAnalysis(null);
      setChartData(null);
      setError("");
      return;
    }

    let cancelled = false;

    const loadAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        setPreview(null);
        setAnalysis(null);
        setChartData(null);

        const [previewResult, analysisResult, chartsResult] =
          await Promise.all([
            getDatasetPreview(datasetId),
            getDatasetAnalysis(datasetId),
            getDatasetCharts(datasetId),
          ]);

        if (cancelled) return;

        setPreview(previewResult);
        setAnalysis(analysisResult);
        setChartData(chartsResult);
      } catch (err) {
        console.error("Analysis loading error:", err);

        if (!cancelled) {
          setError(
            "Unable to load dataset analysis. Your dataset may no longer be available on the server."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAnalysis();

    return () => {
      cancelled = true;
    };
  }, [dataset?.dataset_id, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7">

      {/* Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Analysis
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Explore dataset statistics, patterns and visualizations.
          </p>
        </div>

        {dataset && (
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Analysis
          </button>
        )}
      </section>

      {/* Empty State */}
      {!dataset ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
            <Database size={24} className="text-slate-500" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            No Dataset Selected
          </h2>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Upload a CSV or Excel dataset to start exploring your data.
          </p>
        </div>
      ) : (
        <>
          {/* Dataset Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                  <FileSpreadsheet size={22} className="text-slate-600" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    CURRENT DATASET
                  </p>
                  <h2 className="mt-1 truncate text-sm font-semibold text-slate-900">
                    {dataset.filename}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-6 border-t border-slate-100 pt-4 sm:border-0 sm:pt-0">
                <div>
                  <p className="text-xl font-semibold text-slate-900">
                    {dataset.total_rows.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">Total Rows</p>
                </div>

                <div className="h-9 w-px bg-slate-200" />

                <div>
                  <p className="text-xl font-semibold text-slate-900">
                    {dataset.total_columns.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">Total Columns</p>
                </div>
              </div>
            </div>
          </section>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white">
              <Loader2 size={27} className="animate-spin text-blue-600" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Loading dataset analysis...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Preparing statistics and visualizations.
              </p>
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="rounded-xl border border-red-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <AlertCircle size={20} className="mt-0.5 text-red-600" />

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Unable to load analysis
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={handleRefresh}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
                  >
                    <RefreshCw size={15} />
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Content */}
          {!loading && !error && (
            <div className="space-y-8">

              {preview && (
                <section>
                  <SectionHeader
                    title="Dataset Preview"
                    description="Review the uploaded dataset and its records."
                    icon={FileSpreadsheet}
                  />
                  <DataTable dataset={preview} />
                </section>
              )}

              {analysis && (
                <section>
                  <SectionHeader
                    title="Statistical Summary"
                    description="Understand the structure and quality of your data."
                    icon={Database}
                  />
                  <AnalysisSummary analysis={analysis} />
                </section>
              )}

              {chartData && (
                <section>
                  <SectionHeader
                    title="Data Visualization"
                    description="Explore patterns and distributions through charts."
                    icon={BarChart3}
                  />
                  <Charts chartData={chartData} />
                </section>
              )}

              <section>
                <SectionHeader
                  title="AI Insights"
                  description="Discover useful patterns and observations."
                  icon={BrainCircuit}
                />
                <Insights datasetId={dataset.dataset_id} />
              </section>

              <section>
                <SectionHeader
                  title="Ask Your Data"
                  description="Ask questions and explore your dataset using natural language."
                  icon={MessageSquare}
                />
                <Chatbot datasetId={dataset.dataset_id} />
              </section>

            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Analysis;
