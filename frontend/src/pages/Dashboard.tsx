
import {
  Database,
  BarChart3,
  BrainCircuit,
  MessageSquare,
  UploadCloud,
  FileSpreadsheet,
  ArrowRight,
  ChartNoAxesCombined,
  Bot,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useDataset } from "../context/DatasetContext";

const Dashboard = () => {
  const { dataset } = useDataset();

  const stats = [
    {
      title: "Total Datasets",
      value: dataset ? "1" : "0",
      description: "Uploaded in this session",
      icon: Database,
    },
    {
      title: "Total Records",
      value: dataset ? dataset.total_rows.toLocaleString() : "0",
      description: "Records in current dataset",
      icon: BarChart3,
    },
    {
      title: "Total Columns",
      value: dataset ? dataset.total_columns.toString() : "0",
      description: "Columns in current dataset",
      icon: BrainCircuit,
    },
    {
      title: "AI Insights",
      value: "—",
      description: "Insights generated",
      icon: MessageSquare,
    },
  ];

  const actions = [
    {
      title: "Upload Dataset",
      description: "Import CSV or Excel files",
      icon: UploadCloud,
      path: "/datasets",
    },
    {
      title: "Explore Analysis",
      description: "View statistics and charts",
      icon: ChartNoAxesCombined,
      path: "/analysis",
    },
    {
      title: "AI Data Assistant",
      description: "Ask questions about your data",
      icon: Bot,
      path: "/chat",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">

      {/* Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your datasets and explore data insights.
          </p>
        </div>

        <Link
          to="/datasets"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          <UploadCloud size={17} />
          Upload Dataset
        </Link>
      </section>

      {/* Statistics */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-slate-800">
          Workspace Overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50">
                    <Icon size={18} className="text-slate-500" />
                  </div>
                </div>

                <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Dataset */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recent Dataset
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your currently uploaded dataset.
            </p>
          </div>

          <Link
            to="/datasets"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Upload new
            <ArrowRight size={15} />
          </Link>
        </div>

        {dataset ? (
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
              <FileSpreadsheet size={22} className="text-slate-600" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-slate-900">
                {dataset.filename}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {dataset.total_rows.toLocaleString()} rows · {dataset.total_columns} columns
              </p>
            </div>

            <Link
              to="/analysis"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600"
            >
              View Analysis
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
              <FileSpreadsheet size={23} className="text-slate-500" />
            </div>

            <h3 className="mt-4 text-sm font-semibold text-slate-800">
              No datasets uploaded
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Upload a CSV or Excel file to start exploring your data.
            </p>

            <Link
              to="/datasets"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <UploadCloud size={16} />
              Upload Dataset
            </Link>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Quickly access your analytics tools.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {action.description}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
