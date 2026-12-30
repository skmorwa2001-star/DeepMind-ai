# 🤝 Contributing to DataMind.Ai

First of all, thank you for your interest in contributing to **DataMind.Ai**!

We welcome developers, students, designers, and open-source enthusiasts who want to improve data analysis, visualization, and AI-powered insights.

This guide explains how to set up the project, report issues, submit changes, and collaborate with the community.

---

## 📌 Table of Contents

- Getting Started
- Project Setup
- Development Guidelines
- Branch Naming Convention
- Commit Message Convention
- How to Contribute
- Pull Request Guidelines
- Reporting Bugs
- Suggesting Features
- Code of Conduct

---

## 🚀 Getting Started

Before contributing, make sure you have:

- Git
- Python 3.10 or later
- Node.js and npm
- A GitHub account
- VS Code or another code editor

You should also be familiar with basic Git, Python, React, and TypeScript.

## 💻 Project Setup

### 1. Fork the Repository

Fork the official repository:

https://github.com/skmorwa2001-star/DeepMind-ai

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/DeepMind-ai.git
cd DeepMind-ai
```

### 3. Backend Setup

Create and activate a virtual environment.

**Windows:**

```powershell
python -m venv .venv
.venv\Scripts\activate
```

**Install dependencies:**

```powershell
pip install -r requirements.txt
```

**Configure environment variables:**

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit your `.env` file or expose API keys.

**Run the backend:**

```powershell
uvicorn backend.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

### 4. Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
```

Create a `.env.local` file if needed:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

**Start the frontend:**

```powershell
npm run dev
```

Frontend URL:

http://localhost:5173

---

## 🏗️ Development Guidelines

DataMind.Ai uses the following technologies:

| Component | Technology |
|---|---|
| Backend | FastAPI |
| Language | Python |
| Data Processing | Pandas |
| Frontend | React + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| AI Integration | Groq |
| Version Control | Git + GitHub |

Please follow these guidelines:

- Keep code clean, readable, and maintainable.
- Use meaningful variable and function names.
- Avoid unnecessary dependencies.
- Handle errors properly.
- Do not expose API keys or sensitive information.
- Test your changes before submitting a PR.
- Update documentation when functionality changes.

## 🌿 Branch Naming Convention

Use descriptive branch names.

| Type | Example |
|---|---|
| Backend | `backend/feature-name` |
| Frontend | `frontend/feature-name` |
| Bug Fix | `fix/issue-description` |
| Documentation | `docs/document-name` |
| Feature | `feature/feature-name` |

Avoid unclear names such as `new-branch` or `test123`.

## 📝 Commit Message Convention

Use clear and consistent commit messages.

Recommended prefixes:

| Prefix | Purpose |
|---|---|
| `[BACKEND]` | Backend changes |
| `[FRONTEND]` | Frontend changes |
| `[FIX]` | Bug fixes |
| `[FEATURE]` | New functionality |
| `[DOCS]` | Documentation |
| `[TEST]` | Test-related changes |
| `[MERGE]` | Branch integration |

Examples:

```bash
git commit -m "[BACKEND] Improve dataset processing"
git commit -m "[FRONTEND] Improve dashboard UI"
git commit -m "[FIX] Resolve CSV upload error"
git commit -m "[DOCS] Update API documentation"
```

## 🔧 How to Contribute

Follow these steps:

1. Fork the repository.
2. Clone your fork.
3. Create a new branch.
4. Make your changes.
5. Test your implementation.
6. Commit your changes.
7. Push your branch.
8. Open a Pull Request against the official `main` branch.

Example:

```bash
git checkout -b feature/improve-data-analysis

git add .

git commit -m "[FEATURE] Improve data analysis"

git push origin feature/improve-data-analysis
```

Then open a Pull Request on GitHub.

## 🔍 Pull Request Guidelines

Before submitting a Pull Request:

- Ensure your code works locally.
- Explain what you changed and why.
- Link related GitHub issues.
- Add screenshots for UI changes.
- Include testing details.
- Update documentation where necessary.
- Check that no secrets or unrelated files are included.

Use the repository's Pull Request template.

Maintainers may request changes before merging.

## 🐛 Reporting Bugs

Found a bug?

Please create an issue using our **Bug Report** template.

Include:

- A clear description.
- Steps to reproduce.
- Expected behavior.
- Actual behavior.
- Relevant error logs or screenshots.

Remove personal data, API keys, and credentials before sharing logs.

## 💡 Suggesting Features

Have an idea to improve DataMind.Ai?

Create a GitHub issue using the **Feature Request** template.

Explain:

- The problem you want to solve.
- Your proposed solution.
- Why the feature would be useful.
- Any relevant examples or mockups.

## 🔐 Security Issues

Please do not publish API keys, passwords, or sensitive security vulnerabilities in public issues.

For security concerns, follow the instructions in our `SECURITY.md` file.

## 📜 Code of Conduct

All contributors are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

We believe in building a respectful, inclusive, and collaborative developer community.

---

## 💙 Thank You!

Every contribution matters, whether it is fixing a small bug, improving documentation, suggesting an idea, or building a new feature.

Thank you for helping make **DataMind.Ai** better.

**Upload • Analyze • Discover**

Happy Contributing! 🚀