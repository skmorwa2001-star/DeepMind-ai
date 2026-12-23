
from fastapi import APIRouter, HTTPException
from backend.services.dataset_storage import get_dataset

router = APIRouter(
    prefix="/dataset",
    tags=["Dataset"]
)


@router.get("/{dataset_id}")
def dataset_preview(dataset_id: str, limit: int = 5):

    dataset = get_dataset(dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    df = dataset["data"]

    return {
        "dataset_id": dataset_id,
        "filename": dataset["filename"],
        "total_rows": len(df),
        "total_columns": len(df.columns),
        "columns": df.columns.tolist(),
        "preview": df.head(limit).fillna("").to_dict(orient="records")
    }
