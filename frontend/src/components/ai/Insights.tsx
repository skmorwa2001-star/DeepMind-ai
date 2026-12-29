
import { useEffect, useState } from "react";
import {
  Sparkles,
  RefreshCw,
  FileText,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import { getDatasetInsights } from "../../services/api";
import type { InsightsResponse } from "../../types";

interface InsightsProps {
  datasetId: string;
}

const Insights = ({ datasetId }: InsightsProps) => {
  const [insights, setInsights] = useState<InsightsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setInsights(null);
    setError("");
    setLoading(false);
  }, [datasetId]);

  const handleGenerateInsights = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDatasetInsights(datasetId);
      setInsights(response);
    } catch (err) {
      console.error("AI Insights error:", err);
      setError("Unable to generate insights. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Lightbulb size={20} className="text-slate-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              AI Insights
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Discover patterns and observations from your dataset.
          </p>
        </div>

        <button
          onClick={handleGenerateInsights}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <RefreshCw size={16} className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              {insights ? "Regenerate Insights" : "Generate Insights"}
            </>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <RefreshCw
            size={28}
            className="mx-auto animate-spin text-slate-500"
          />

          <h3 className="mt-4 font-semibold text-slate-800">
            Analyzing dataset
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Please wait while insights are being generated.
          </p>
        </div>
      )}

      {/* Results */}
      {!loading && insights && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                <FileText size={19} className="text-slate-700" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Analysis Report
                </h3>

                <p className="text-xs text-slate-500">
                  {insights.filename}
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <CheckCircle2 size={14} />
              Generated
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {insights.ai_insights}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !insights && !error && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
            <Sparkles size={22} className="text-slate-600" />
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            No insights generated yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Generate an analysis report to understand important patterns,
            trends and observations in your dataset.
          </p>
        </div>
      )}
    </section>
  );
};

export default Insights;
