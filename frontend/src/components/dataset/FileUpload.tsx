
import { useState } from "react";
import type { ChangeEvent } from "react";
import axios from "axios";
import { UploadCloud, FileSpreadsheet } from "lucide-react";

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

      // Reset previous dataset results
      setResult(null);
      setPreview(null);
      setAnalysis(null);
      setChartData(null);
      setDataset(null);

      // Step 1: Upload dataset
      const response = await uploadDataset(file);

      setResult(response);
      setDataset(response);

      // Step 2: Get dataset preview
      const datasetPreview = await getDatasetPreview(
        response.dataset_id
      );
      setPreview(datasetPreview);

      // Step 3: Get automated EDA
      const analysisResult = await getDatasetAnalysis(
        response.dataset_id
      );
      setAnalysis(analysisResult);

      // Step 4: Get charts
      const chartsResult = await getDatasetCharts(
        response.dataset_id
      );
      setChartData(chartsResult);

    } catch (err: unknown) {
      console.error("Dataset processing error:", err);

      if (axios.isAxiosError(err)) {
        console.error(
          "Backend error response:",
          err.response?.data
        );

        console.error(
          "HTTP status:",
          err.response?.status
        );

        const backendMessage =
          err.response?.data?.detail ||
          err.response?.data?.message;

        setError(
          backendMessage ||
          err.message ||
          "Unable to process dataset. Please try again."
        );
      } else if (err instanceof Error) {
        setError(err.message);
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

    // Clear previous results
    setResult(null);
    setPreview(null);
    setAnalysis(null);
    setChartData(null);
    setDataset(null);
    setError("");
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

      {/* Upload Header */}
      <div className="mb-5 flex items-center gap-3">
        <UploadCloud className="shrink-0 text-blue-600" size={26} />

        <h2 className="text-lg font-semibold text-slate-900">
          Upload Dataset
        </h2>
      </div>

      {/* File Selection */}
      <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-slate-300 p-6 text-center transition hover:border-blue-500 sm:p-8">

        <FileSpreadsheet
          className="mb-3 text-blue-600"
          size={36}
        />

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
          onChange={handleFileChange}
          disabled={loading}
        />
      </label>

      {/* Selected File */}
      {file && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <FileSpreadsheet size={18} className="text-green-600" />
          <span className="break-all">{file.name}</span>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Analyzing Dataset..." : "Upload Dataset"}
      </button>

      {/* Error Message */}
      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <p className="font-semibold">Dataset processing failed</p>
          <p className="mt-1 break-words">{error}</p>
        </div>
      )}

      {/* Upload Success */}
      {result && (
        <div className="mt-5 break-words rounded-lg border border-green-200 bg-green-50 p-4">

          <p className="font-semibold text-green-700">
            Dataset uploaded successfully!
          </p>

          <p className="mt-2 text-sm text-slate-600">
            File: {result.filename}
          </p>

          <p className="text-sm text-slate-600">
            Rows: {result.total_rows} | Columns:{" "}
            {result.total_columns}
          </p>

          <p className="mt-2 break-all text-xs text-slate-500">
            Dataset ID: {result.dataset_id}
          </p>
        </div>
      )}

      {/* Dataset Preview */}
      {preview && (
        <div className="mt-8 min-w-0">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Dataset Preview
          </h2>

          <DataTable dataset={preview} />
        </div>
      )}

      {/* Automated EDA */}
      {analysis && (
        <div className="mt-8 min-w-0">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Automated Data Analysis
          </h2>

          <AnalysisSummary analysis={analysis} />
        </div>
      )}

      {/* Data Visualization */}
      {chartData && (
        <div className="mt-8 min-w-0">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Data Visualization
          </h2>

          <Charts chartData={chartData} />
        </div>
      )}

      {/* AI Insights */}
      {result && (
        <div className="mt-8 min-w-0">
          <Insights datasetId={result.dataset_id} />
        </div>
      )}

      {/* AI Chatbot */}
      {result && (
        <div className="mt-8 min-w-0">
          <Chatbot datasetId={result.dataset_id} />
        </div>
      )}

    </div>
  );
};

export default FileUpload;
