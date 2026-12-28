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

export interface DatasetAnalysis {
  dataset_id: string;
  filename: string;
  analysis: {
    total_rows: number;
    total_columns: number;
    missing_values: Record<string, number>;
    duplicate_rows: number;
    data_types: Record<string, string>;
    numerical_statistics: Record<
      string,
      Record<string, number>
    >;
    categorical_statistics: Record<
      string,
      {
        unique_values: number;
        most_common: string | null;
      }
    >;
  };
}

export interface ChartItem {
  chart_type: string;
  column: string;
  figure: string;
}

export interface ChartResponse {
  dataset_id: string;
  filename: string;
  total_charts: number;
  charts: ChartItem[];
}


export interface InsightsResponse {
  dataset_id: string;
  filename: string;
  ai_insights: string;
}
