
import pandas as pd
from fastapi import HTTPException


def read_dataset(file, filename):

    filename = filename.lower().strip()

    try:
        # CSV files
        if filename.endswith(".csv"):

            encodings = ["utf-8-sig", "utf-8", "cp1252", "latin1"]

            for encoding in encodings:
                try:
                    file.seek(0)

                    df = pd.read_csv(
                        file,
                        encoding=encoding,
                        sep=None,
                        engine="python"
                    )

                    break

                except UnicodeDecodeError:
                    continue

            else:
                raise ValueError("Unsupported CSV encoding")

        # Excel files
        elif filename.endswith((".xlsx", ".xls")):

            file.seek(0)
            df = pd.read_excel(file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and Excel files are supported"
            )

        # Validate dataset
        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="The uploaded file contains no data"
            )

        if len(df.columns) == 0:
            raise HTTPException(
                status_code=400,
                detail="No columns found in the uploaded file"
            )

        # Clean column names
        df.columns = df.columns.astype(str).str.strip()

        return df

    except HTTPException:
        raise

    except Exception as e:
        print("Dataset reading error:", str(e))

        raise HTTPException(
            status_code=400,
            detail=f"Unable to read file: {str(e)}"
        )
