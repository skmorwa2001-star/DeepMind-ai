
import {
  Settings as SettingsIcon,
  Database,
  ShieldCheck,
  Info,
} from "lucide-react";

const Settings = () => {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your DataMind-AI workspace preferences.
        </p>
      </div>

      {/* General Settings */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <SettingsIcon size={19} className="text-slate-600" />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              General
            </h2>
            <p className="text-xs text-slate-500">
              Basic workspace information
            </p>
          </div>
        </div>

        <div className="space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Workspace Name
            </label>
            <input
              type="text"
              defaultValue="DataMind-AI Workspace"
              className="w-full max-w-md rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Platform
            </label>
            <p className="text-sm text-slate-500">
              DataMind-AI Analytics Platform
            </p>
          </div>
        </div>
      </section>

      {/* Data Settings */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <Database size={19} className="text-slate-600" />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Data Management
            </h2>
            <p className="text-xs text-slate-500">
              Dataset processing information
            </p>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Supported file formats
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Upload datasets in CSV or Excel format.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-600">
              CSV · XLSX · XLS
            </span>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <ShieldCheck size={19} className="text-slate-600" />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Security & Privacy
            </h2>
            <p className="text-xs text-slate-500">
              Application security information
            </p>
          </div>
        </div>

        <div className="p-5">
          <p className="text-sm text-slate-600">
            Your API credentials are managed through backend environment
            variables. Never share your API keys or upload sensitive
            personal information.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <Info size={19} className="text-slate-600" />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              About DataMind-AI
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              AI-powered data analysis and visualization platform.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Settings;
