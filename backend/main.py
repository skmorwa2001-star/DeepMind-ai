
from fastapi import FastAPI

app = FastAPI(
    title="DataMind-AI API",
    description="AI-Powered Automated Data Analysis Platform",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to DataMind-AI Backend!",
        "status": "Running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
