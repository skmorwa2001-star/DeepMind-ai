
import { useState } from "react";
import { UploadCloud, FileSpreadsheet } from "lucide-react";

import {
  uploadDataset,
  getDatasetPreview,
} from "../../services/api";

import DataTable from "./DataTable";

import type {
  DatasetUploadResponse,
  DatasetPreview,
} from "../../types";

const FileUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DatasetUploadResponse | null>(null);
  const [preview, setPreview] = useState<DatasetPreview | null>(null);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);
      setPreview(null);

      const response = await uploadDataset(file);
      setResult(response);

      const datasetPreview = await getDatasetPreview(
        response.dataset_id
      );

      setPreview(datasetPreview);
    } catch {
      setError("Upload or dataset preview failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <UploadCloud className="text-blue-600" size={26} />
        <h2 className="text-lg font-semibold text-slate-900">
          Upload Dataset
        </h2>
      </div>

      <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-slate-300 p-8 hover:border-blue-500">
        <FileSpreadsheet className="mb-3 text-blue-600" size={36} />

        <p className="font-medium text-slate-700">
          Choose CSV or Excel file
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Supported formats: .csv, .xlsx, .xls
        </p>

        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={(e) => {
            setFile(e.target.files?.[0] || null);
            setResult(null);
            setPreview(null);
            setError("");
          }}
        />
      </label>

      {file && (
        <p className="mt-4 text-sm text-slate-600">
          Selected: {file.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Dataset"}
      </button>

      {error && (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      )}

      {result && (
        <div className="mt-5 rounded-lg bg-green-50 p-4">
          <p className="font-semibold text-green-700">
            Dataset uploaded successfully!
          </p>

          <p className="mt-2 text-sm text-slate-600">
            File: {result.filename}
          </p>

          <p className="text-sm text-slate-600">
            Rows: {result.total_rows} | Columns: {result.total_columns}
          </p>

          <p className="mt-2 break-all text-xs text-slate-500">
            Dataset ID: {result.dataset_id}
          </p>
        </div>
      )}

      {preview && <DataTable dataset={preview} />}
    </div>
  );
};

export default FileUpload;
