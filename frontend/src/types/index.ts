export interface DatasetUploadResponse {
  message: string;
  dataset_id: string;
  filename: string;
  total_rows: number;
  total_columns: number;
  columns: string[];
}

export interface DatasetPreview {
  dataset_id: string;
  filename: string;
  total_rows: number;
  total_columns: number;
  columns: string[];
  preview: Record<string, unknown>[];
}

export interface ChatResponse {
  dataset_id: string;
  question: string;
  answer: string;
}