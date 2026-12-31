
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { DatasetUploadResponse } from "../types";

interface DatasetContextType {
  dataset: DatasetUploadResponse | null;
  setDataset: (dataset: DatasetUploadResponse | null) => void;
}

const DatasetContext = createContext<DatasetContextType | undefined>(
  undefined
);

interface DatasetProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "datamind_dataset";

const getSavedDataset = (): DatasetUploadResponse | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return null;

    const parsed = JSON.parse(saved);

    if (
      typeof parsed.dataset_id === "string" &&
      typeof parsed.filename === "string" &&
      typeof parsed.total_rows === "number" &&
      typeof parsed.total_columns === "number" &&
      Array.isArray(parsed.columns)
    ) {
      return parsed as DatasetUploadResponse;
    }

    return null;
  } catch {
    return null;
  }
};

export const DatasetProvider = ({
  children,
}: DatasetProviderProps) => {
  const [dataset, setDataset] =
    useState<DatasetUploadResponse | null>(getSavedDataset);

  useEffect(() => {
    const clear = () => setDataset(null);
    window.addEventListener("datamind:dataset-expired", clear);
    return () => window.removeEventListener("datamind:dataset-expired", clear);
  }, []);

  useEffect(() => {
    try {
      if (dataset) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      console.error("Unable to save dataset information:", error);
    }
  }, [dataset]);

  return (
    <DatasetContext.Provider value={{ dataset, setDataset }}>
      {children}
    </DatasetContext.Provider>
  );
};

export const useDataset = () => {
  const context = useContext(DatasetContext);

  if (!context) {
    throw new Error(
      "useDataset must be used inside DatasetProvider"
    );
  }

  return context;
};
