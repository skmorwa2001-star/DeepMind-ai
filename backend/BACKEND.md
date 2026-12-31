# DataMind.Ai — Backend Documentation

## Overview

The DataMind.Ai backend powers the platform's data processing, exploratory data analysis, visualization, and AI-assisted dataset interaction.

It is built using **Python and FastAPI**, with Pandas for data processing and Groq API for AI-powered explanations.

The backend follows a modular structure that separates API routes, business logic, data processing, and AI services.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API framework |
| Pandas | Data processing and analysis |
| Plotly | Data visualization |
| Groq API | AI-powered insights and chat |
| Uvicorn | ASGI server |

## Architecture

```text
DataMind.Ai/
│
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── routes/
│   │   ├── upload.py
│   │   ├── dataset.py
│   │   ├── analysis.py
│   │   ├── charts.py
│   │   ├── insights.py
│   │   └── chat.py
│   │
│   └── services/
│       ├── file_service.py
│       └── dataset_storage.py
│
├── data_engine/
│   ├── eda.py
│   ├── visualization.py
│   └── query_engine.py
│
├── ai_assistant/
│   ├── assistant.py
│   ├── prompts.py
│   ├── insights.py
│   └── chat.py
│
└── requirements.txt
```

## Core Modules

### 1. File Upload and Processing

The file service handles uploaded CSV and Excel datasets.

Supported formats:

- `.csv`
- `.xlsx`
- `.xls`

Responsibilities:

- Read uploaded files using Pandas.
- Handle common encoding issues in CSV files.
- Validate uploaded dataset content.
- Prepare datasets for analysis.

### 2. Dataset Management

The dataset storage service manages uploaded datasets and makes them available to other backend modules.

**Current implementation:** Dataset information is stored in memory using a Python dictionary. Data may be lost when the backend restarts or redeploys.

Persistent storage is planned for future development.

### 3. Exploratory Data Analysis

The EDA engine processes datasets and calculates useful information, including:

- Total rows and columns.
- Numerical and categorical columns.
- Statistical summaries.
- Missing values.
- Duplicate records.
- Column-level information.

Pandas performs the calculations.

### 4. Automatic Chart Generation

The visualization engine generates charts based on dataset column types.

Examples include:

- Histograms for numerical columns.
- Bar charts for categorical columns.
- Other suitable visualizations based on available data.

Plotly is used for chart generation.

### 5. AI-Powered Insights

The AI assistant uses the Groq API to explain dataset analysis results in natural language.

The workflow:

1. The backend calculates dataset statistics.
2. Relevant analysis results are prepared.
3. The AI model receives the verified information.
4. The model generates understandable explanations.

The LLM explains calculated results rather than replacing the underlying statistical calculations.

### 6. Natural Language Dataset Chat

Users can ask questions about their uploaded datasets.

Examples:

- What is the average value of this column?
- Which category has the highest sales?
- How many missing values are present?
- What are the top-performing records?

The query engine handles supported data operations, while the AI assistant helps generate understandable responses.

## API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Health check |
| POST | `/upload/` | Upload CSV or Excel file |
| GET | `/dataset/{dataset_id}` | Retrieve dataset preview |
| GET | `/analysis/{dataset_id}` | Retrieve EDA results |
| GET | `/charts/{dataset_id}` | Generate chart data |
| GET | `/insights/{dataset_id}` | Generate AI insights |
| POST | `/chat/{dataset_id}` | Ask questions about a dataset |

## Local Development Setup

### Prerequisites

- Python 3.10+
- pip
- Git
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/skmorwa2001-star/DeepMind-ai.git

cd DeepMind-ai
```

### 2. Create a virtual environment

**Windows PowerShell:**

```powershell
python -m venv .venv

.venv\Scripts\activate
```

### 3. Install dependencies

```powershell
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit your actual API key to GitHub.

### 5. Start the backend server

```powershell
uvicorn backend.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

## Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key for Groq AI integration |

The frontend separately uses `VITE_API_BASE_URL` to connect to the backend.

## Security Considerations

- Keep API keys and credentials in environment variables.
- Validate uploaded file formats and content.
- Avoid exposing sensitive dataset information.
- Configure CORS for trusted frontend origins.
- Apply upload-size limits and API rate limiting.
- Implement authentication and dataset access control before supporting multiple users.

For vulnerability reporting, refer to [SECURITY.md](SECURITY.md).

## Deployment

The current deployment uses:

| Component | Platform |
|---|---|
| Backend | Render |
| Frontend | Vercel |

**Production Backend:**

https://deepmind-ai-backend.onrender.com/

## Future Improvements

- Persistent dataset storage.
- User authentication and authorization.
- Dataset ownership and access control.
- Improved error handling and logging.
- Background processing for large datasets.
- API rate limiting.
- Automated backend testing.
- Scalable deployment architecture.

---

**DataMind.Ai — Backend**

*Upload • Analyze • Discover*