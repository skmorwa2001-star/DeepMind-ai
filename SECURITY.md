# 🔐 Security Policy — DataMind.Ai

At **DataMind.Ai**, security and responsible data handling are important priorities.

We appreciate security researchers, developers, and community members who help us identify and report vulnerabilities.

This document explains our supported versions, vulnerability reporting process, and security guidelines.

---

## 📌 Supported Versions

Security updates are provided for the latest actively maintained version of DataMind.Ai.

| Version | Security Support |
|---|---|
| Latest `main` branch | Supported |
| Older versions | Not guaranteed |

---

## 🚨 Reporting a Security Vulnerability

If you discover a security vulnerability, please report it responsibly.

**Please do not disclose security vulnerabilities through public GitHub issues or pull requests.**

Instead, use GitHub's private vulnerability reporting feature:

[Report a Vulnerability](https://github.com/skmorwa2001-star/DeepMind-ai/security/advisories/new)

When submitting a report, include:

- A clear description of the vulnerability.
- Steps to reproduce the issue.
- Potential security impact.
- Affected components or endpoints.
- Relevant screenshots or logs, with sensitive information removed.
- Suggested mitigation, if available.

Please avoid accessing, modifying, or downloading other users' data while investigating a vulnerability.

---

## 🔑 API Keys & Secrets Management

DataMind.Ai uses external AI services and environment variables.

Follow these rules:

- Never commit API keys or passwords to GitHub.
- Store backend credentials in environment variables.
- Keep `.env` files out of version control.
- Never expose `GROQ_API_KEY` in frontend code.
- Do not hardcode credentials in source files.
- Rotate credentials immediately if they are accidentally exposed.
- Use separate credentials for development and production.

Example:

```env
GROQ_API_KEY=your_secret_api_key
```

For production, configure secrets through the hosting provider's environment settings.

**Important:** Variables prefixed with `VITE_` are exposed to browser-side code. Never store private credentials in them.

---

## 📂 Dataset & File Upload Security

DataMind.Ai allows users to upload CSV and Excel datasets.

Contributors should follow these practices:

- Validate uploaded file extensions and content.
- Set reasonable upload size limits.
- Handle malformed or corrupted files safely.
- Avoid trusting filenames supplied by users.
- Prevent path traversal and unsafe file access.
- Avoid executing uploaded file contents as code.
- Do not expose uploaded datasets through public URLs.
- Avoid logging sensitive dataset information.
- Clean up temporary files when they are no longer needed.

Uploaded datasets may contain personal or confidential information. Handle them responsibly.

---

## 🌐 API Security

All backend API changes should consider:

- Input validation.
- Safe error handling.
- Appropriate CORS configuration.
- Protection against unauthorized access.
- Request size limits.
- Rate limiting where appropriate.
- Secure handling of external API responses.
- Avoiding unnecessary exposure of internal errors.

Do not expose internal stack traces, API credentials, or sensitive application information in API responses.

---

## 🤖 AI Integration Security

DataMind.Ai uses AI services to generate insights and answer dataset-related questions.

Contributors should:

- Treat uploaded dataset content as untrusted input.
- Avoid allowing dataset text to override system instructions.
- Validate AI-generated output before presenting it as factual.
- Never expose API keys in AI prompts or responses.
- Avoid sending sensitive information to external AI providers without appropriate user consent.
- Handle external AI service failures safely.

AI-generated responses should not be treated as guaranteed accurate results.

---

## 🛡️ Frontend Security

Frontend contributors should:

- Avoid exposing private environment variables.
- Validate user inputs.
- Avoid unsafe HTML rendering.
- Never store API secrets in browser storage.
- Handle API errors without exposing sensitive information.
- Keep dependencies updated.
- Review third-party packages before adding them.

---

## 🔍 Responsible Disclosure

We request that security researchers:

1. Act in good faith.
2. Avoid accessing or modifying other users' information.
3. Do not disrupt production services.
4. Do not publicly disclose vulnerabilities before maintainers have had a reasonable opportunity to investigate.
5. Provide sufficient information to reproduce the issue safely.

We appreciate responsible security research and collaboration.

---

## 📋 Security Checklist for Contributors

Before submitting a Pull Request:

- [ ] No API keys, passwords, or credentials are included.
- [ ] `.env` files are not committed.
- [ ] User inputs are validated.
- [ ] Uploaded files are handled safely.
- [ ] Errors do not expose sensitive information.
- [ ] No unnecessary sensitive data is logged.
- [ ] Dependencies are reviewed.
- [ ] Security implications of changes have been considered.

---

## 📜 Contact

For security-related concerns, use GitHub Private Vulnerability Reporting:

[DataMind.Ai Security Advisories](https://github.com/skmorwa2001-star/DeepMind-ai/security/advisories)

For general project questions, use GitHub Discussions or Issues.

---

**DataMind.Ai**

*Upload • Analyze • Discover*

Building smarter data analysis with security in mind.