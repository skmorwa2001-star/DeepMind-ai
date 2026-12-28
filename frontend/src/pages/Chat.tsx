
import { Bot, Database, Sparkles } from "lucide-react";

import Chatbot from "../components/ai/Chatbot";
import { useDataset } from "../context/DatasetContext";

const ChatPage = () => {
  const { dataset } = useDataset();

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-blue-600">
          <Sparkles size={22} />
          <span className="text-sm font-semibold">
            AI POWERED ASSISTANT
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          AI Data Assistant
        </h1>

        <p className="mt-2 text-slate-500">
          Ask questions and explore your dataset using natural language.
        </p>
      </div>

      {dataset ? (
        <Chatbot datasetId={dataset.dataset_id} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Database
            size={40}
            className="mx-auto mb-4 text-slate-400"
          />

          <Bot size={24} className="mx-auto mb-3 text-blue-500" />

          <h2 className="text-lg font-semibold text-slate-800">
            No Dataset Selected
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Upload a CSV or Excel file from the Datasets page
            to start chatting with your data.
          </p>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
