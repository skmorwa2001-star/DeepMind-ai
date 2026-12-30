<p align="center">
  <img src="assets/datamind-logo.png" alt="DataMind.Ai Logo" width="200">
</p>

<h1 align="center">DataMind.Ai</h1>

<p align="center">
  Upload • Analyze • Discover
</p>

# 🧠 DataMind.Ai

### Upload • Analyze • Discover

**DataMind.Ai** is an AI-powered data analysis platform that transforms raw datasets into meaningful insights. Upload CSV or Excel files, explore statistical summaries, visualize data, and ask questions about your dataset using natural language.

Our goal is to make data analysis simpler, faster, and more accessible.

\<p align="center">   \<a href="[https://deepmind-ai-frontend-git-main-skmorwa2001-star.vercel.app/](https://deepmind-ai-frontend-git-main-skmorwa2001-star.vercel.app/)">     \<strong>🌐 Live Demo\</strong>   \</a>   \&nbsp; • \&nbsp;   \<a href="[https://github.com/skmorwa2001-star/DeepMind-ai](https://github.com/skmorwa2001-star/DeepMind-ai)">     \<strong>📂 GitHub Repository\</strong>   \</a> \</p>

---

## 📸 Project Overview

DataMind.Ai provides an interactive workspace where users can upload datasets, understand their structure, explore visualizations, and interact with an AI assistant.

**The workflow:**

1. Upload a CSV or Excel dataset.
2. Preview the uploaded data.
3. Generate statistical analysis.
4. Explore charts and visualizations.
5. Generate AI-powered insights.
6. Ask questions about the dataset using natural language.

---

## ✨ Features

### 📁 Dataset Management

- Upload CSV and Excel files.
- Preview dataset records.
- View dataset dimensions and columns.
- Handle common file-reading errors.

### 📊 Exploratory Data Analysis

- Dataset overview and statistics.
- Numerical and categorical column analysis.
- Missing-value detection.
- Duplicate-record detection.
- Automatic chart generation.

### 📈 Data Visualization

- Interactive data visualizations.
- Numerical data distributions.
- Categorical data comparisons.
- Easy-to-understand charts.

### 🤖 AI-Powered Insights

- Generate natural-language dataset insights.
- Understand important patterns.
- Get explanations of statistical findings.

### 💬 AI Data Assistant

- Ask questions about uploaded datasets.
- Explore averages, totals, highest and lowest values.
- Identify missing values and duplicates.
- Receive context-aware answers.

### 🎨 Modern Dashboard

- Clean analytics workspace.
- Responsive navigation.
- Dataset overview and statistics.
- Dedicated analysis, insights, and chat pages.

---

## 🛠️ Tech Stack

| Layer               | Technologies      |
| ------------------- | ----------------- |
| Frontend            | React, TypeScript |
| Build Tool          | Vite              |
| Styling             | Tailwind CSS      |
| UI Icons            | Lucide React      |
| HTTP Client         | Axios             |
| Backend             | Python, FastAPI   |
| Data Processing     | Pandas            |
| Visualization       | Plotly            |
| AI Integration      | Groq API          |
| Version Control     | Git, GitHub       |
| Frontend Deployment | Vercel            |
| Backend Deployment  | Render            |

---

## 🏗️ Project Architecture

```text
DataMind.Ai/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── dataset/
│   │   │   ├── analysis/
│   │   │   └── ai/
│   │   │
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   │
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── main.py
│   └── config.py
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
├── tests/
├── uploads/
│
├── .github/
├── requirements.txt
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run DataMind.Ai locally.

### Prerequisites

Make sure you have installed:

- Python 3.10+
- Node.js and npm
- Git
- A Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/skmorwa2001-star/DeepMind-ai.git

cd DeepMind-ai
```

### 2. Backend Setup

Create a virtual environment:

**Windows:**

```powershell
python -m venv .venv

.venv\Scripts\activate
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```powershell
uvicorn backend.main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```powershell
cd frontend

npm install
```

Create `frontend/.env.local`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the frontend:

```powershell
npm run dev
```

Frontend runs at:

`http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint                 | Description                   |
| ------ | ------------------------ | ----------------------------- |
| GET    | `/`                      | Backend welcome message       |
| GET    | `/health`                | Health check                  |
| POST   | `/upload/`               | Upload a dataset              |
| GET    | `/dataset/{dataset_id}`  | Get dataset preview           |
| GET    | `/analysis/{dataset_id}` | Get EDA results               |
| GET    | `/charts/{dataset_id}`   | Generate chart data           |
| GET    | `/insights/{dataset_id}` | Generate AI insights          |
| POST   | `/chat/{dataset_id}`     | Ask questions about a dataset |

Interactive API documentation is available at `/docs` when enabled.

---

## 🚀 Deployment

DataMind.Ai is deployed using:

| Component | Platform |
| --------- | -------- |
| Frontend  | Vercel   |
| Backend   | Render   |

**Live Application:**

[https://deepmind-ai-frontend-git-main-skmorwa2001-star.vercel.app/](https://deepmind-ai-frontend-git-main-skmorwa2001-star.vercel.app/)

**Backend:**

[https://deepmind-ai-backend.onrender.com/](https://deepmind-ai-backend.onrender.com/)

---

## 🔐 Environment Variables

Never commit secret credentials to GitHub.

| Variable            | Description                |
| ------------------- | -------------------------- |
| `GROQ_API_KEY`      | API key for AI integration |
| `VITE_API_BASE_URL` | Backend API base URL       |

Keep `.env`, `.env.local`, and other secret files out of version control.

---

## 🤝 Contributing

Contributions are welcome!

If you want to improve DataMind.Ai:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your implementation.
5. Commit and push your changes.
6. Open a Pull Request.

Please read our [CONTRIBUTING.md](CONTRIBUTING.md) before contributing.

Also review our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## 🐛 Issues & Feature Requests

Found a bug or have an idea?

Please create a GitHub issue using the available templates:

- Bug Report
- Feature Request
- Question

[Open an Issue](https://github.com/skmorwa2001-star/DeepMind-ai/issues)

---

## 🔒 Security

If you discover a security vulnerability, please follow the instructions in [SECURITY.md](SECURITY.md).

Do not publish API keys, credentials, or private dataset information in public issues.

---

## 🗺️ Future Roadmap

Planned improvements include:

- [ ] Persistent dataset storage.
- [ ] User authentication and dataset management.
- [ ] PDF analysis report generation.
- [ ] Download cleaned datasets.
- [ ] Advanced chart customization.
- [ ] More intelligent natural-language queries.
- [ ] Support for larger datasets.
- [ ] Improved deployment and scalability.

---

## 👨‍💻 Project Maintainers

**DataMind.Ai**

Created and maintained by the DataMind.Ai development team.

GitHub: [@skmorwa2001-star](https://github.com/skmorwa2001-star)

---

\<p align="center">
&#x20; \<strong>DataMind.Ai\</strong>
&#x20; \<br/>
&#x20; Upload • Analyze • Discover
&#x20; \<br/>\<br/>
&#x20; Built to make data analysis more accessible.
\</p>
