
import { Database, BarChart3 } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">

      {/* Workspace Identity */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900">
          <BarChart3 size={19} className="text-white" />
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Analytics Workspace
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            DataMind-AI Platform
          </p>
        </div>
      </div>

      {/* Workspace Status */}
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 sm:px-3">
        <Database size={15} className="text-slate-500" />

        <span className="text-xs font-medium text-slate-600">
          <span className="hidden sm:inline">Data </span>
          Workspace
        </span>
      </div>

    </header>
  );
};

export default Navbar;
