
import { useState } from "react";
import type { ChangeEvent } from "react";
import axios from "axios";
import {
  UploadCloud,
  FileSpreadsheet,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import {
  uploadDataset,
  getDatasetPreview,
  getDatasetAnalysis,
  getDatasetCharts,
} from "../../services/api";

import DataTable from "./DataTable";
import AnalysisSummary from "../analysis/AnalysisSummary";
import Charts from "../analysis/Charts";
import Insights from "../ai/Insights";
import Chatbot from "../ai/Chatbot";
import { useDataset } from "../../context/DatasetContext";

import type {
  DatasetUploadResponse,
  DatasetPreview,
  DatasetAnalysis,
  ChartResponse,
} from "../../types";

const FileUpload = () => {
  const { setDataset } = useDataset();

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [result, setResult] =
    useState<DatasetUploadResponse | null>(null);

  const [preview, setPreview] =
    useState<DatasetPreview | null>(null);

  const [analysis, setAnalysis] =
    useState<DatasetAnalysis | null>(null);

  const [chartData, setChartData] =
    useState<ChartResponse | null>(null);

  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    const allowedExtensions = [".csv", ".xlsx", ".xls"];
    const extension = file.name
      .slice(file.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Only CSV and Excel files are supported.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      setResult(null);
      setPreview(null);
      setAnalysis(null);
      setChartData(null);
      setDataset(null);

      const response = await uploadDataset(file);
      setResult(response);
      setDataset(response);

      const datasetPreview = await getDatasetPreview(
        response.dataset_id
      );
      setPreview(datasetPreview);

      const analysisResult = await getDatasetAnalysis(
        response.dataset_id
      );
      setAnalysis(analysisResult);

      const chartsResult = await getDatasetCharts(
        response.dataset_id
      );
      setChartData(chartsResult);

    } catch (err: unknown) {
      console.error("Dataset processing error:", err);

      if (axios.isAxiosError(err)) {
        console.error(
          "Backend error response:",
          JSON.stringify(err.response?.data, null, 2)
        );

        setError(
          err.response?.data?.detail ||
          err.response?.data?.message ||
          "Backend request failed."
        );
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0] || null;

    setFile(selectedFile);
    setResult(null);
    setPreview(null);
    setAnalysis(null);
    setChartData(null);
    setDataset(null);
    setError("");
  };

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* File Selection */}
      <label className="flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/50 px-5 py-8 text-center transition hover:border-slate-400 hover:bg-slate-50">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
          <FileSpreadsheet size={25} className="text-slate-600" />
        </div>

        <p className="mt-4 text-sm font-semibold text-slate-800">
          {file ? "Change selected file" : "Choose a CSV or Excel file"}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Click here to browse files from your computer
        </p>

        <span className="mt-3 rounded-md bg-white px-3 py-1.5 text-xs text-slate-500 shadow-sm">
          CSV · XLSX · XLS
        </span>

        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={handleFileChange}
          disabled={loading}
        />
      </label>

      {/* Selected File */}
      {file && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileSpreadsheet
              size={20}
              className="shrink-0 text-slate-500"
            />

            <div className="min-w-0">
              <p className="break-all text-sm font-medium text-slate-800">
                {file.name}
              </p>

              <p className="text-xs text-slate-500">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          </div>

          <CheckCircle2
            size={18}
            className="shrink-0 text-emerald-600"
          />
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Processing Dataset...
          </>
        ) : (
          <>
            <UploadCloud size={17} />
            Upload Dataset
          </>
        )}
      </button>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">
            Dataset processing failed
          </p>

          <p className="mt-1 break-words">{error}</p>
        </div>
      )}

      {/* Success */}
      {result && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={19} className="text-emerald-600" />

            <p className="text-sm font-semibold text-emerald-800">
              Dataset uploaded successfully
            </p>
          </div>

          <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <p>
              <span className="font-medium">File:</span>{" "}
              {result.filename}
            </p>

            <p>
              <span className="font-medium">Rows:</span>{" "}
              {result.total_rows}
            </p>

            <p>
              <span className="font-medium">Columns:</span>{" "}
              {result.total_columns}
            </p>
          </div>
        </div>
      )}

      {/* Dataset Preview */}
      {preview && (
        <section className="min-w-0 space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Dataset Preview
          </h2>

          <DataTable dataset={preview} />
        </section>
      )}

      {/* Automated EDA */}
      {analysis && (
        <section className="min-w-0 space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Automated Data Analysis
          </h2>

          <AnalysisSummary analysis={analysis} />
        </section>
      )}

      {/* Charts */}
      {chartData && (
        <section className="min-w-0 space-y-4 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Data Visualization
          </h2>

          <Charts chartData={chartData} />
        </section>
      )}

      {/* AI Insights */}
      {result && (
        <section className="min-w-0 border-t border-slate-200 pt-6">
          <Insights datasetId={result.dataset_id} />
        </section>
      )}

      {/* AI Chat */}
      {result && (
        <section className="min-w-0 border-t border-slate-200 pt-6">
          <Chatbot datasetId={result.dataset_id} />
        </section>
      )}

    </div>
  );
};

export default FileUpload;
