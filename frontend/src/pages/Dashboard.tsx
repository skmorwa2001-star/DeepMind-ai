
import {
  BarChart3,
  Database,
  BrainCircuit,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  UploadCloud,
  ChartNoAxesCombined,
  FileSpreadsheet,
  Activity,
  Bot,
} from "lucide-react";

import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Datasets",
      value: "—",
      description: "Uploaded datasets",
      icon: Database,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Records",
      value: "—",
      description: "Records analyzed",
      icon: BarChart3,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "AI Insights",
      value: "—",
      description: "Insights generated",
      icon: BrainCircuit,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Chat Queries",
      value: "—",
      description: "Questions answered",
      icon: MessageSquare,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-8">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="relative z-10 grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:p-10">

          <div className="max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles size={14} />
              AI POWERED ANALYTICS
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Welcome to{" "}
              <span className="text-indigo-600">
                DataMind-AI
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Transform your raw data into meaningful insights.
              Upload datasets, explore interactive visualizations,
              and discover hidden patterns with AI-powered analysis.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to="/datasets"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <UploadCloud size={18} />
                Upload Dataset
                <ArrowUpRight size={16} />
              </Link>

              <Link
                to="/analysis"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ChartNoAxesCombined size={18} />
                Explore Analysis
              </Link>

            </div>
          </div>

          {/* Decorative Analytics Illustration */}
          <div className="hidden lg:flex lg:items-center lg:justify-center">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-indigo-50">

              <div className="absolute inset-5 rounded-full border border-indigo-100" />

              <div className="absolute inset-10 rounded-full border border-indigo-200" />

              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
                <BrainCircuit size={48} className="text-indigo-600" />
              </div>

              <div className="absolute right-1 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-md">
                <BarChart3 size={21} className="text-blue-600" />
              </div>

              <div className="absolute bottom-5 left-1 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-md">
                <Sparkles size={21} className="text-violet-600" />
              </div>

            </div>
          </div>

        </div>

        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-indigo-50/70 blur-3xl" />

      </section>

      {/* Workspace Statistics */}
      <section>

        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Workspace Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your data analytics activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >

                <div className="flex items-center justify-between">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-slate-300"
                  />

                </div>

                <p className="mt-5 text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* Recent Datasets */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Datasets
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Access your recently uploaded data files.
            </p>
          </div>

          <Link
            to="/datasets"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            View Datasets
            <ArrowUpRight size={16} />
          </Link>

        </div>

        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50">
            <FileSpreadsheet
              size={32}
              className="text-slate-400"
            />
          </div>

          <h3 className="mt-5 font-semibold text-slate-800">
            Your workspace is ready
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Upload your first CSV or Excel dataset to start
            exploring insights and visualizations.
          </p>

          <Link
            to="/datasets"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <UploadCloud size={17} />
            Upload Dataset
          </Link>

        </div>

      </section>

      {/* Quick Actions */}
      <section>

        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Access your most-used workspace tools.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Upload */}
          <Link
            to="/datasets"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <UploadCloud size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-800">
                Upload Dataset
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Import CSV or Excel files.
              </p>
            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-slate-400 transition group-hover:text-indigo-600"
            />
          </Link>

          {/* Analysis */}
          <Link
            to="/analysis"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <ChartNoAxesCombined size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-800">
                Explore Analysis
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                View statistics and charts.
              </p>
            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-slate-400 transition group-hover:text-indigo-600"
            />
          </Link>

          {/* AI Assistant */}
          <Link
            to="/chat"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Bot size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-800">
                AI Data Assistant
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Ask questions about your data.
              </p>
            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-slate-400 transition group-hover:text-indigo-600"
            />
          </Link>

        </div>

      </section>

      {/* Platform Information */}
      <section className="flex flex-col gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:flex-row sm:items-center">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
          <Activity size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">
            Your Data Intelligence Workspace
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-600">
            Analyze datasets, generate AI insights and interact
            with your data from one unified platform.
          </p>
        </div>

      </section>

    </div>
  );
};

export default Dashboard;
