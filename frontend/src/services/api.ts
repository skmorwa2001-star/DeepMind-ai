
import axios from "axios";

import type {
  DatasetUploadResponse,
  DatasetPreview,
  DatasetAnalysis,
  ChartResponse,
  ChatResponse,
  InsightsResponse,
} from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const uploadDataset = async (
  file: File
): Promise<DatasetUploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post<DatasetUploadResponse>(
    "/upload/",
    formData
  );

  return response.data;
};

export const getDatasetPreview = async (
  datasetId: string
): Promise<DatasetPreview> => {
  const response = await api.get<DatasetPreview>(
    `/dataset/${datasetId}`
  );

  return response.data;
};

export const getDatasetAnalysis = async (
  datasetId: string
): Promise<DatasetAnalysis> => {
  const response = await api.get<DatasetAnalysis>(
    `/analysis/${datasetId}`
  );

  return response.data;
};

export const getDatasetCharts = async (
  datasetId: string
): Promise<ChartResponse> => {
  const response = await api.get<ChartResponse>(
    `/charts/${datasetId}`
  );

  return response.data;
};

export const getDatasetInsights = async (
  datasetId: string
): Promise<InsightsResponse> => {
  const response = await api.get<InsightsResponse>(
    `/insights/${datasetId}`
  );

  return response.data;
};

export const sendChatMessage = async (
  datasetId: string,
  question: string
): Promise<ChatResponse> => {
  const response = await api.post<ChatResponse>(
    `/chat/${datasetId}`,
    { question }
  );

  return response.data;
};

export default api;
