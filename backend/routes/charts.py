
from fastapi import APIRouter, HTTPException
from backend.services.dataset_storage import get_dataset
from data_engine.visualization import generate_charts

router = APIRouter(
    prefix="/charts",
    tags=["Data Visualization"]
)


@router.get("/{dataset_id}")
def get_charts(dataset_id: str):

    dataset = get_dataset(dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    df = dataset["data"]

    charts = generate_charts(df)

    return {
        "dataset_id": dataset_id,
        "filename": dataset["filename"],
        "total_charts": len(charts),
        "charts": charts
    }
