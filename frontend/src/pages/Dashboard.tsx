import { BarChart3, Database, BrainCircuit, MessageSquare } from "lucide-react";
import FileUpload from "../components/dataset/FileUpload";

const Dashboard = () => {
  const stats = [
    { title: "Total Datasets", value: "0", icon: Database },
    { title: "Total Records", value: "0", icon: BarChart3 },
    { title: "AI Insights", value: "0", icon: BrainCircuit },
    { title: "Chat Queries", value: "0", icon: MessageSquare },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome to DataMind-AI
        </h1>
        <p className="mt-1 text-slate-500">
          Your intelligent data analysis workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.title}</p>
                <Icon className="text-blue-600" size={22} />
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8">
        <h2 className="text-lg font-semibold text-slate-900">
          Get Started
        </h2>

        <p className="mt-2 text-slate-500">
          Upload your first dataset to begin automated data analysis.
        </p>
        <div className="mt-8">
         <FileUpload />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;