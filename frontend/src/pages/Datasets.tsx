
import { UploadCloud } from "lucide-react";
import FileUpload from "../components/dataset/FileUpload";

const Datasets = () => {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          My Datasets
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Upload, manage, and explore your data files.
        </p>
      </div>

      {/* Upload Workspace */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
            <UploadCloud size={20} className="text-slate-700" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Upload Dataset
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Import a CSV or Excel file for analysis.
            </p>
          </div>
        </div>

        <FileUpload />
      </div>

    </div>
  );
};

export default Datasets;
