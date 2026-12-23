# Contributing to DataMind-AI

Welcome to **DataMind-AI – AI-Powered Automated Data Analysis Platform!**

Thank you for contributing to our project. This document defines the rules, Git workflow, commit conventions, and collaboration practices that every team member must follow.

Our goal is to maintain clean, organized, maintainable, and collaborative development.

---

## 1. Project Overview

DataMind-AI is an AI-powered data analysis platform that allows users to:

- Upload CSV and Excel files.
- Perform automated Exploratory Data Analysis (EDA).
- Generate interactive graphs and visualizations.
- Identify missing values, duplicates, and outliers.
- Generate AI-powered data insights.
- Ask questions about datasets using an AI assistant.
- Export analysis reports.

### Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Backend | Python, FastAPI |
| Data Processing | Pandas, NumPy |
| Visualization | Plotly |
| AI Integration | LLM API |
| Database | SQLite / PostgreSQL |
| Version Control | Git and GitHub |

---

## 2. Team Responsibilities

The project is divided into three major development areas.

| Team Member | Role | Responsibilities |
|---|---|---|
| Member 1 | Backend Developer | FastAPI, APIs, file upload, server-side processing |
| Member 2 | AI & Data Analyst | EDA, statistics, AI assistant, insights |
| Member 3 | Frontend Developer | UI, dashboard, charts integration, frontend |

### Backend Developer

- Develop backend APIs using FastAPI.
- Implement CSV and Excel file upload.
- Handle file validation and processing.
- Connect backend with data analysis modules.
- Handle API errors and responses.

### AI & Data Analyst

- Develop automated EDA functions.
- Calculate statistical information.
- Implement missing value and outlier detection.
- Develop automatic chart-selection logic.
- Integrate the AI assistant.
- Generate dataset-based insights.

### Frontend Developer

- Develop the user interface.
- Create file upload functionality.
- Design the analytics dashboard.
- Integrate interactive charts.
- Create the AI chat interface.
- Connect frontend with backend APIs.

---

## 3. Repository Structure

The project follows a modular folder structure.

```text
DataMind-AI/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
│
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── routes/
│   └── services/
│
├── data_engine/
│   ├── eda.py
│   ├── statistics.py
│   ├── visualization.py
│   └── data_cleaning.py
│
├── ai_assistant/
│   ├── assistant.py
│   ├── prompts.py
│   └── insights.py
│
├── tests/
├── uploads/
│
├── README.md
├── CONTRIBUTING.md
├── requirements.txt
├── .gitignore
└── .env.example
```

Contributors should work primarily inside their assigned modules.

---

## 4. Branching Strategy

We use separate Git branches to avoid conflicts and maintain stable code.

| Branch | Purpose |
|---|---|
| `main` | Stable and integrated project |
| `backend` | Backend development |
| `ai-data` | AI and data analysis development |
| `frontend` | Frontend development |

### Branch Rules

1. Every member must work on their assigned branch.
2. Do not push incomplete code directly to `main`.
3. Do not modify another member's module without coordination.
4. Keep your branch updated with the latest `main`.
5. Merge code into `main` through Pull Requests.

---

## 5. Getting Started

### Step 1: Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd DataMind-AI
```

### Step 2: Check available branches

```bash
git branch -a
```

### Step 3: Switch to your assigned branch

For example, the backend developer:

```bash
git switch backend
```

If the branch exists only on GitHub:

```bash
git fetch origin
git switch --track origin/backend
```

Replace `backend` with your assigned branch.

---

## 6. Daily Git Workflow

Every contributor must follow this workflow.

### A. Before starting work

Update your local repository:

```bash
git switch main
git pull origin main
```

Switch to your assigned branch:

```bash
git switch backend
```

Merge the latest main changes into your branch:

```bash
git merge main
```

### B. After completing work

Check modified files:

```bash
git status
```

Stage changes:

```bash
git add .
```

Commit changes using the approved commit convention:

```bash
git commit -m "[BACKEND] Add CSV upload API"
```

Push changes:

```bash
git push origin backend
```

### C. Create a Pull Request

After pushing your code:

1. Open the GitHub repository.
2. Go to Pull Requests.
3. Click New Pull Request.
4. Select your branch as the source.
5. Select `main` as the destination.
6. Add a meaningful title and description.
7. Request a code review.
8. Merge after approval and testing.

---

## 7. Commit Message Convention

**Every contributor MUST follow this commit message format.**

### Standard Format

```text
[KEYWORD] Short description of the task
```

### Approved Commit Keywords

| Keyword | Purpose |
|---|---|
| `[FIX]` | Bug fixing and error correction |
| `[BACKEND]` | Backend development |
| `[FRONTEND]` | Frontend development |
| `[AI]` | AI assistant and AI integration |
| `[EDA]` | Exploratory Data Analysis |
| `[CHART]` | Graphs and visualization |
| `[DATA]` | Data processing and cleaning |
| `[DOCS]` | Documentation updates |
| `[TEST]` | Testing and test cases |
| `[REFACTOR]` | Code restructuring and optimization |
| `[SETUP]` | Project setup and configuration |
| `[SECURITY]` | Security improvements |
| `[STYLE]` | UI styling and formatting |
| `[DB]` | Database-related changes |
| `[API]` | API development and modification |

### Commit Examples

**Backend:**

```bash
git commit -m "[BACKEND] Add CSV upload endpoint"
```

**Frontend:**

```bash
git commit -m "[FRONTEND] Create analytics dashboard"
```

**AI Integration:**

```bash
git commit -m "[AI] Implement dataset chatbot"
```

**Data Analysis:**

```bash
git commit -m "[EDA] Add missing value detection"
```

**Visualization:**

```bash
git commit -m "[CHART] Add correlation heatmap"
```

**Bug Fixing:**

```bash
git commit -m "[FIX] Resolve Excel upload error"
```

**Documentation:**

```bash
git commit -m "[DOCS] Update project documentation"
```

### Commit Rules

1. Always use uppercase keywords.
2. Always write keywords inside square brackets.
3. Use one primary keyword per commit.
4. Keep descriptions short and meaningful.
5. Avoid vague messages such as `update`, `changes`, or `final code`.
6. Use `[FIX]` for correcting existing bugs.
7. Use `[REFACTOR]` when improving code without changing its intended functionality.

---

## 8. Pull Request Guidelines

Every Pull Request must contain:

### PR Title

Follow the same keyword convention.

Example:

```text
[BACKEND] Implement CSV and Excel upload
```

### PR Description

Explain:

- What changes were made?
- Which features were added?
- Which files were modified?
- How was the code tested?
- Are there any known issues?

### PR Checklist

- [ ] Code follows project structure.
- [ ] No unnecessary files included.
- [ ] Code has been tested.
- [ ] No API keys or passwords included.
- [ ] No unresolved merge conflicts.
- [ ] Commit messages follow the convention.
- [ ] Changes are compatible with existing modules.

### Review Rules

- Project owner should review incoming Pull Requests.
- Test the functionality before merging.
- Resolve review comments before merging.
- Do not merge broken or incomplete code into `main`.

---

## 9. Coding Standards

All contributors must maintain consistent coding practices.

### Python Guidelines

- Follow PEP 8 conventions.
- Use meaningful variable and function names.
- Write reusable functions.
- Avoid unnecessary duplicate code.
- Add comments where necessary.
- Handle errors properly.

Example:

```python
def calculate_missing_values(data):
    missing_values = data.isnull().sum()
    return missing_values
```

### Frontend Guidelines

- Use clean and organized HTML.
- Keep CSS and JavaScript in separate files.
- Use reusable UI components where possible.
- Maintain responsive design.
- Follow consistent naming conventions.

### General Guidelines

- Write readable code.
- Keep modules independent.
- Test your changes.
- Communicate before making major structural changes.

---

## 10. API Integration Guidelines

Frontend and backend developers must coordinate API structures before integration.

Proposed initial API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/upload` | Upload dataset |
| GET | `/dataset/{id}` | Dataset preview |
| GET | `/analysis/{id}` | EDA results |
| GET | `/charts/{id}` | Visualization data |
| POST | `/chat/{id}` | Ask AI about dataset |

API response formats and error handling should be discussed between the frontend and backend developers before implementation.

---

## 11. Security Guidelines

Security is important because users will upload their own datasets.

Never commit:

- API keys.
- Passwords.
- `.env` files.
- Private datasets.
- Personal information.
- Database credentials.

Use `.env.example` to document required environment variables without exposing their values.

Use `.gitignore` to exclude sensitive and unnecessary files.

---

## 12. Communication and Collaboration

All team members should:

1. Communicate task progress regularly.
2. Inform the team before major code changes.
3. Discuss API changes before modifying shared interfaces.
4. Review Pull Requests carefully.
5. Avoid overwriting another member's work.
6. Keep branches updated.
7. Report bugs and integration issues.
8. Help other contributors when integration problems arise.

---

## 13. Development Milestones

The project will be developed in phases.

| Phase | Goal |
|---|---|
| Phase 1 | Project setup and file upload |
| Phase 2 | Dataset processing and EDA |
| Phase 3 | Automatic graph generation |
| Phase 4 | AI assistant integration |
| Phase 5 | Complete dashboard integration |
| Phase 6 | Testing, optimization and deployment |

Every phase should be tested before moving to the next major milestone.

---

## 14. Final Contribution Rules

Before contributing to DataMind-AI, every member must agree to the following:

- Follow the assigned branch strategy.
- Follow the commit keyword convention.
- Submit code through Pull Requests.
- Test code before pushing.
- Maintain the existing folder structure.
- Never expose private credentials or user data.
- Respect other contributors' work.
- Keep the `main` branch stable.

---

## Thank You!

Every contribution matters, whether it is a bug fix, new feature, visualization, AI integration, or documentation improvement.

**Let's build DataMind-AI together!**

*Project: DataMind-AI*  
*Development: Collaborative Team Project*  
*Version Control: Git & GitHub*