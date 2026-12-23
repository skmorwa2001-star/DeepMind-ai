
from fastapi import APIRouter, HTTPException
from backend.services.dataset_storage import get_dataset
from data_engine.eda import perform_eda

router = APIRouter(
    prefix="/analysis",
    tags=["Data Analysis"]
)


@router.get("/{dataset_id}")
def analyze_dataset(dataset_id: str):

    dataset = get_dataset(dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    df = dataset["data"]

    result = perform_eda(df)

    return {
        "dataset_id": dataset_id,
        "filename": dataset["filename"],
        "analysis": result
    }
