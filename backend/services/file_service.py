
import pandas as pd
from fastapi import HTTPException


def read_dataset(file, filename):
    filename = filename.lower().strip()

    try:
        # Read CSV files
        if filename.endswith(".csv"):
            encodings = ["utf-8-sig", "utf-8", "cp1252", "latin1"]

            df = None
            last_error = None

            for encoding in encodings:
                try:
                    file.seek(0)

                    df = pd.read_csv(
                        file,
                        encoding=encoding,
                        sep=",",
                        quotechar='"',
                        on_bad_lines="error"
                    )
                    break

                except UnicodeDecodeError as error:
                    last_error = error

            if df is None:
                raise ValueError(
                    f"Could not decode CSV: {last_error}"
                )

        # Read Excel files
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

    except Exception as error:
        print("Dataset reading error:", repr(error))

        raise HTTPException(
            status_code=400,
            detail=f"Unable to read file: {str(error)}"
        )
