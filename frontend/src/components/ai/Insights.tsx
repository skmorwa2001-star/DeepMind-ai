
import { useState } from "react";
import { Sparkles, RefreshCw } from "lucide-react";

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
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-5 flex items-center gap-3">
        <Sparkles className="text-purple-600" size={26} />

        <h2 className="text-xl font-bold text-slate-900">
          AI Dataset Insights
        </h2>
      </div>

      <p className="mb-5 text-sm text-slate-500">
        Generate intelligent insights and explanations from your dataset.
      </p>

      <button
        onClick={handleGenerateInsights}
        disabled={loading}
        className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <RefreshCw size={18} className="animate-spin" />
            Generating Insights...
          </>
        ) : (
          <>
            <Sparkles size={18} />
            Generate AI Insights
          </>
        )}
      </button>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {insights && (
        <div className="mt-6 rounded-lg bg-purple-50 p-5">

          <h3 className="mb-3 font-semibold text-purple-900">
            Analysis of {insights.filename}
          </h3>

          <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {insights.ai_insights}
          </div>

        </div>
      )}

    </div>
  );
};

export default Insights;
