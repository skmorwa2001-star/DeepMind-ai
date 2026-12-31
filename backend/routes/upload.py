
from fastapi import APIRouter, UploadFile, File, HTTPException
from backend.services.file_service import read_dataset
from backend.services.dataset_storage import save_dataset
import uuid

router = APIRouter(
    prefix="/upload",
    tags=["File Upload"]
)


@router.post("/")
async def upload_dataset(file: UploadFile = File(...)):

    allowed_extensions = (".csv", ".xlsx", ".xls")

    if not file.filename.lower().endswith(allowed_extensions):
        raise HTTPException(
            status_code=400,
            detail="Only CSV and Excel files are allowed"
        )

    df = read_dataset(file.file, file.filename.lower())

    dataset_id = str(uuid.uuid4())

    file.file.seek(0)
    save_dataset(dataset_id, file.filename, file.file.read())

    return {
        "message": "Dataset uploaded successfully",
        "dataset_id": dataset_id,
        "filename": file.filename,
        "total_rows": len(df),
        "total_columns": len(df.columns),
        "columns": df.columns.tolist()
    }
