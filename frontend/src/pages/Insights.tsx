
import { Sparkles, Database } from "lucide-react";
import Insights from "../components/ai/Insights";
import { useDataset } from "../context/DatasetContext";

const InsightsPage = () => {
  const { dataset } = useDataset();

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-purple-600">
          <Sparkles size={22} />
          <span className="text-sm font-semibold">
            POWERED BY AI
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          AI Insights
        </h1>

        <p className="mt-2 text-slate-500">
          Discover patterns, trends and meaningful findings
          from your uploaded dataset.
        </p>
      </div>

      {dataset ? (
        <Insights datasetId={dataset.dataset_id} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Database
            size={40}
            className="mx-auto mb-4 text-slate-400"
          />

          <h2 className="text-lg font-semibold text-slate-800">
            No Dataset Selected
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Upload a CSV or Excel file from the Datasets page
            to generate AI insights.
          </p>
        </div>
      )}
    </div>
  );
};

export default InsightsPage;
