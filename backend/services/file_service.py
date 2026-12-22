
import pandas as pd
from fastapi import HTTPException


def read_dataset(file, filename):

    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(file)

        elif filename.endswith((".xlsx", ".xls")):
            df = pd.read_excel(file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and Excel files are supported"
            )

        return df

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded file"
        )
