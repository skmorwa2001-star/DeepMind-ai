from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.services.dataset_storage import get_dataset
from ai_assistant.chat import chat_with_dataset

router = APIRouter(
    prefix="/chat",
    tags=["AI Chatbot"]
)


class ChatRequest(BaseModel):
    question: str


@router.post("/{dataset_id}")
def chat_dataset(dataset_id: str, request: ChatRequest):

    dataset = get_dataset(dataset_id)

    if dataset is None:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    df = dataset["data"]

    answer = chat_with_dataset(
        df,
        request.question
    )

    return {
        "dataset_id": dataset_id,
        "question": request.question,
        "answer": answer
    }