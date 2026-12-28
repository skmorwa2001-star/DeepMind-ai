
import { useState } from "react";
import {
  Sparkles,
  RefreshCw,
  BrainCircuit,
  FileText,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { getDatasetInsights } from "../../services/api";
import type { InsightsResponse } from "../../types";

interface InsightsProps {
  datasetId: string;
}

const Insights = ({ datasetId }: InsightsProps) => {
  const [insights, setInsights] =
    useState<InsightsResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateInsights = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDatasetInsights(datasetId);
      setInsights(response);
    } catch (err) {
      console.error("AI Insights error:", err);
      setError("Unable to generate AI insights. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Main AI Panel */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col gap-5 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
              <BrainCircuit size={25} className="text-indigo-600" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                AI Dataset Intelligence
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Automated analysis powered by AI
              </p>
            </div>
          </div>

          <button
            onClick={handleGenerateInsights}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                {insights ? "Regenerate Insights" : "Generate Insights"}
              </>
            )}
          </button>

        </div>

        {/* Information */}
        <div className="grid gap-4 bg-slate-50/70 p-6 sm:grid-cols-2">

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-500">
              <BrainCircuit size={17} />
              <span className="text-xs font-semibold uppercase tracking-wide">
                AI Engine
              </span>
            </div>

            <p className="font-semibold text-slate-800">
              Intelligent Analysis
            </p>

            <p className="mt-1 text-xs text-slate-500">
              AI-powered dataset interpretation
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-500">
              <FileText size={17} />
              <span className="text-xs font-semibold uppercase tracking-wide">
                Output
              </span>
            </div>

            <p className="font-semibold text-slate-800">
              Data-driven Findings
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Patterns, observations and explanations
            </p>
          </div>

        </div>

      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertCircle size={20} className="mt-0.5 text-red-600" />

          <p className="text-sm text-red-700">
            {error}
          </p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-indigo-100 bg-white p-10 text-center shadow-sm">
          <RefreshCw
            size={32}
            className="mx-auto animate-spin text-indigo-600"
          />

          <h3 className="mt-4 font-semibold text-slate-800">
            Analyzing your dataset
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            AI is examining patterns and preparing meaningful findings.
          </p>
        </div>
      )}

      {/* Generated Insights */}
      {!loading && insights && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                <CheckCircle2 size={21} className="text-emerald-600" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Analysis Results
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Generated for {insights.filename}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Completed
            </span>
          </div>

          <div className="p-6">
            <div className="whitespace-pre-wrap text-sm leading-8 text-slate-700">
              {insights.ai_insights}
            </div>
          </div>

        </div>
      )}

      {/* Empty State */}
      {!loading && !insights && !error && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
            <Sparkles size={27} className="text-indigo-600" />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-800">
            Ready to discover insights?
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Generate an AI-powered analysis to uncover useful patterns,
            trends and observations hidden inside your dataset.
          </p>

        </div>
      )}

    </div>
  );
};

export default Insights;
