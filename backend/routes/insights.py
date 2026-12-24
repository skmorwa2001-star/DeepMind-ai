
from fastapi import APIRouter, HTTPException

from backend.services.dataset_storage import get_dataset
from data_engine.eda import perform_eda
from ai_assistant.assistant import generate_dataset_insights

router = APIRouter(
    prefix="/insights",
    tags=["AI Insights"]
)


@router.get("/{dataset_id}")
def get_ai_insights(dataset_id: str):

    dataset = get_dataset(dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    df = dataset["data"]

    # Generate EDA results
    eda_results = perform_eda(df)

    # Generate AI insights
    insights = generate_dataset_insights(eda_results)

    return {
        "dataset_id": dataset_id,
        "filename": dataset["filename"],
        "ai_insights": insights
    }
