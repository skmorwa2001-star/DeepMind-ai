
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()

from backend.security import guard
from backend.routes.upload import router as upload_router
from backend.routes.dataset import router as dataset_router
from backend.routes.analysis import router as analysis_router
from backend.routes.charts import router as charts_router
from backend.routes.insights import router as insights_router
from backend.routes.chat import router as chat_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="DataMind-AI API",
    description="AI-Powered Automated Data Analysis Platform",
    version="1.0.0"
)

# Added before CORS so that error responses still get CORS headers
app.middleware("http")(guard)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://deepmind-ai-frontend-git-main-skmorwa2001-star.vercel.app",
        "https://deepmind-ai-frontend.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(dataset_router)
app.include_router(analysis_router)
app.include_router(charts_router)
app.include_router(insights_router)
app.include_router(chat_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to DataMind-AI Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
