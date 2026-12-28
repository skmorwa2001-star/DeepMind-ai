
import {
  Database,
  Sparkles,
  UploadCloud,
} from "lucide-react";

import FileUpload from "../components/dataset/FileUpload";

const Datasets = () => {
  return (
    <div className="mx-auto max-w-[1500px] space-y-8">

      {/* Page Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-blue-600">
          <Sparkles size={16} />
          Data Management
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          My Datasets
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Upload, manage, and explore your data files.
        </p>
      </div>

      {/* Dataset Information */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <Database size={25} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Dataset Management Workspace
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload CSV or Excel files to begin automated analysis.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <section>
        <div className="mb-5 flex items-center gap-2">
          <UploadCloud className="text-blue-600" size={21} />
          <h2 className="text-lg font-bold text-slate-900">
            Upload New Dataset
          </h2>
        </div>

        <FileUpload />
      </section>

    </div>
  );
};

export default Datasets;
