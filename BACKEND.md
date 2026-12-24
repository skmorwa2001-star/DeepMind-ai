# DataMind-AI — Backend Architecture

## 1. Project Overview

DataMind-AI is an AI-powered automated data analysis platform that allows users to upload CSV and Excel files, perform Exploratory Data Analysis (EDA), generate visualizations, receive AI-powered insights, and interact with datasets using natural language.

The backend is developed using **Python and FastAPI**. It handles file processing, dataset management, statistical analysis, chart generation, and AI integration.

## 2. Backend Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| Pandas | Data processing and analysis |
| NumPy | Numerical operations |
| Plotly | Interactive chart generation |
| Groq API | AI-powered responses |
| Pydantic | Request validation |
| SQLAlchemy | Future database integration |
| SQLite / PostgreSQL | Planned persistent storage |

## 3. Backend Architecture

The backend follows a modular architecture. Each module has a separate responsibility.

```mermaid
flowchart TD
    A[React + TypeScript Frontend] --> B[FastAPI Backend]

    B --> C[Upload API]
    B --> D[Dataset API]
    B --> E[Analysis API]
    B --> F[Charts API]
    B --> G[Insights API]
    B --> H[Chat API]

    C --> I[File Service]
    I --> J[Dataset Storage]

    D --> J
    E --> K[EDA Engine]
    F --> L[Visualization Engine]
    G --> K
    H --> M[AI Assistant]

    K --> J
    L --> J
    M --> N[Query Engine]
    M --> O[Groq LLM]

    N --> J
```

## 4. Backend Folder Structure

```text
backend/
│
├── main.py
│
├── config.py
│
├── routes/
│   ├── upload.py
│   ├── dataset.py
│   ├── analysis.py
│   ├── charts.py
│   ├── insights.py
│   └── chat.py
│
└── services/
    ├── file_service.py
    └── dataset_storage.py


data_engine/
│
├── eda.py
├── visualization.py
└── query_engine.py


ai_assistant/
│
├── assistant.py
├── prompts.py
├── insights.py
└── chat.py
```

## 5. Backend Modules

### 5.1 Main Application

**File:** `backend/main.py`

Responsibilities:
- Initialize the FastAPI application.
- Configure application metadata.
- Register API routers.
- Provide the main application entry point.

### 5.2 File Upload Module

**Files:**
- `backend/routes/upload.py`
- `backend/services/file_service.py`

Responsibilities:
- Accept CSV and Excel files.
- Validate supported file extensions.
- Read uploaded files using Pandas.
- Generate a unique dataset ID.
- Store the processed dataset.
- Return upload information.

Supported formats:
- `.csv`
- `.xlsx`
- `.xls`

### 5.3 Dataset Management Module

**Files:**
- `backend/routes/dataset.py`
- `backend/services/dataset_storage.py`

Responsibilities:
- Retrieve uploaded datasets.
- Store datasets temporarily.
- Return dataset metadata.
- Generate dataset previews.
- Handle dataset IDs.

Current implementation uses in-memory Python storage.

### 5.4 Exploratory Data Analysis Module

**File:** `data_engine/eda.py`

Function:

`perform_eda(df)`

Responsibilities:
- Calculate total rows and columns.
- Identify missing values.
- Detect duplicate records.
- Identify column data types.
- Generate numerical statistics.
- Generate categorical statistics.

### 5.5 Data Visualization Module

**File:** `data_engine/visualization.py`

Function:

`generate_charts(df)`

Responsibilities:
- Identify numerical columns.
- Identify categorical columns.
- Generate numerical distribution histograms.
- Generate categorical bar charts.
- Return Plotly chart JSON.

### 5.6 AI Insights Module

**Files:**
- `ai_assistant/assistant.py`
- `ai_assistant/prompts.py`
- `ai_assistant/insights.py`

Responsibilities:
- Prepare dataset analysis context.
- Connect with Groq API.
- Generate AI-powered dataset summaries.
- Explain statistical observations.
- Suggest further analysis.

### 5.7 Smart Query Engine

**File:** `data_engine/query_engine.py`

Responsibilities:
- Calculate highest and lowest records.
- Calculate average, maximum, minimum and sum.
- Calculate group-wise averages.
- Identify missing values.
- Count duplicate records.
- Count rows and columns.
- Match basic natural-language column aliases.

The query engine uses Pandas for actual calculations rather than relying on the LLM to calculate statistics.

### 5.8 AI Dataset Chatbot

**File:** `ai_assistant/chat.py`

Responsibilities:
- Accept user questions.
- Retrieve dataset analysis.
- Execute supported Pandas queries.
- Prepare context for the AI model.
- Generate natural-language explanations.

The Groq LLM explains calculated results.

## 6. REST API Endpoints

Base URL:

`http://127.0.0.1:8000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome |
| GET | `/health` | Health check |
| POST | `/upload/` | Upload CSV or Excel |
| GET | `/dataset/{dataset_id}` | Dataset preview |
| GET | `/analysis/{dataset_id}` | Automated EDA |
| GET | `/charts/{dataset_id}` | Generate charts |
| GET | `/insights/{dataset_id}` | Generate AI insights |
| POST | `/chat/{dataset_id}` | Ask dataset questions |

### Chat API Request Example

```json
{
  "question": "Who scored the highest marks?"
}
```

### Chat API Response Example

```json
{
  "dataset_id": "your-dataset-id",
  "question": "Who scored the highest marks?",
  "answer": "Anjali scored the highest marks with 95."
}
```

## 7. Data Processing Workflow

1. User uploads a CSV or Excel file.
2. FastAPI receives the uploaded file.
3. File service reads the file using Pandas.
4. A unique dataset ID is generated.
5. Dataset is stored temporarily.
6. The user requests EDA, charts or AI insights.
7. The backend retrieves the corresponding dataset.
8. The data engine processes the dataset.
9. The AI assistant explains verified analysis results.
10. Results are returned through REST APIs.

## 8. AI Processing Workflow

```text
User Question
     |
     v
Chat API
     |
     v
Dataset Retrieval
     |
     v
Pandas Query Engine
     |
     v
Calculated Query Result
     |
     v
Groq LLM
     |
     v
Natural Language Answer
```

**Important principle:** Pandas is responsible for calculations. The LLM is responsible for explanations. The LLM should not invent dataset statistics.

## 9. Environment Setup

### Step 1: Create Virtual Environment

```powershell
python -m venv .venv
```

### Step 2: Activate Virtual Environment

```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 3: Install Dependencies

```powershell
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit `.env` or expose API keys on GitHub.

### Step 5: Run FastAPI

From the project root:

```powershell
uvicorn backend.main:app --reload
```

### Step 6: Open API Documentation

Swagger UI:

`http://127.0.0.1:8000/docs`

## 10. Current Backend Limitations

The current backend is an MVP implementation. The following improvements are planned:

- Replace in-memory storage with persistent database or file storage.
- Add file size and content validation.
- Improve error handling and logging.
- Add authentication and authorization.
- Add dataset ownership and access control.
- Improve natural-language query understanding.
- Add more advanced statistical operations.
- Add automated backend tests.
- Add API rate limiting and security controls.
- Add production deployment configuration.

**Storage note:** In-memory datasets are lost when the server restarts and are not shared across multiple server workers.

## 11. Future Backend Roadmap

| Phase | Planned Feature |
|---|---|
| Phase 1 | FastAPI foundation |
| Phase 2 | CSV and Excel upload |
| Phase 3 | Dataset preview |
| Phase 4 | Automated EDA |
| Phase 5 | Automatic visualization |
| Phase 6 | AI-powered insights |
| Phase 7 | AI dataset chatbot |
| Phase 8 | Smart query engine |
| Phase 9 | Database integration |
| Phase 10 | Authentication |
| Phase 11 | Report generation |
| Phase 12 | Deployment and optimization |

## 12. Development Guidelines

- Follow modular coding practices.
- Keep API routes separate from business logic.
- Keep data processing inside `data_engine/`.
- Keep AI logic inside `ai_assistant/`.
- Use meaningful function and variable names.
- Handle exceptions properly.
- Never expose API keys or private data.
- Test API endpoints before pushing changes.
- Follow the team's GitHub branch and commit conventions.

## 13. Conclusion

DataMind-AI's backend provides the core functionality required for an automated data analysis platform.

Its modular architecture separates file processing, data analysis, visualization, and AI functionality, making it easier to maintain, test, and extend as the project grows.
