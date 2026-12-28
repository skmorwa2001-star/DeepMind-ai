
import {
  createContext,
  useContext,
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

export const DatasetProvider = ({
  children,
}: DatasetProviderProps) => {
  const [dataset, setDataset] =
    useState<DatasetUploadResponse | null>(null);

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
