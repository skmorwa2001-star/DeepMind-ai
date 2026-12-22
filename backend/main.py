
from fastapi import FastAPI
from backend.routes.upload import router as upload_router
from backend.routes.dataset import router as dataset_router

app = FastAPI(
    title="DataMind-AI API",
    description="AI-Powered Automated Data Analysis Platform",
    version="1.0.0"
)

app.include_router(upload_router)
app.include_router(dataset_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to DataMind-AI Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
