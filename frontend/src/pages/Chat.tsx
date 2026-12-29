
import {
  Bot,
  Database,
  FileSpreadsheet,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import Chatbot from "../components/ai/Chatbot";
import { useDataset } from "../context/DatasetContext";

const ChatPage = () => {
  const { dataset } = useDataset();

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-6">

      {/* Page Header */}
      <section>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          AI Data Assistant
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Ask questions and explore your dataset using natural language.
        </p>
      </section>

      {dataset ? (
        <>
          {/* Dataset Information */}
          <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                <FileSpreadsheet size={22} className="text-slate-600" />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  ACTIVE DATASET
                </p>

                <h2 className="mt-1 truncate text-sm font-semibold text-slate-900">
                  {dataset.filename}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-5 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {dataset.total_rows.toLocaleString()}
                </p>
                <p className="text-xs text-slate-500">Rows</p>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {dataset.total_columns}
                </p>
                <p className="text-xs text-slate-500">Columns</p>
              </div>
            </div>
          </section>

          {/* Chat Section */}
          <section>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                <MessageSquare size={19} className="text-slate-600" />
              </div>

              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Chat with Your Data
                </h2>

                <p className="text-sm text-slate-500">
                  Ask questions and get answers based on your dataset.
                </p>
              </div>
            </div>

            <Chatbot datasetId={dataset.dataset_id} />
          </section>
        </>
      ) : (
        /* Empty State */
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
            <Bot size={25} className="text-slate-600" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            No Dataset Selected
          </h2>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Upload a CSV or Excel dataset before starting a conversation with your data.
          </p>

          <Link
            to="/datasets"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Upload Dataset
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
