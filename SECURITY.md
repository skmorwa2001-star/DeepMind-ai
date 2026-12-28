# Security Policy

## DataMind-AI

DataMind-AI is an AI-powered data analysis platform that allows users to upload datasets, generate visualizations, receive AI-powered insights, and interact with their data using natural language.

We take application security, data privacy, and responsible handling of user information seriously.

## 1. Supported Versions

Security updates are provided for the latest development version.

| Version | Supported |
|---|---|
| Latest version | Yes |
| Older versions | No |

## 2. Reporting a Vulnerability

If you discover a security vulnerability in DataMind-AI, please report it responsibly.

- Do not publicly disclose vulnerabilities before they are addressed.
- Do not exploit vulnerabilities or access other users' data.
- Provide clear steps to reproduce the issue.
- Include relevant logs or screenshots without exposing sensitive information.

**Contact:** [Add project maintainer email]

## 3. API Key Protection

- Never commit API keys, tokens, or passwords to GitHub.
- Store sensitive credentials in environment variables.
- Keep `.env` files excluded from version control.
- Use `.env.example` with placeholder values only.
- Rotate credentials immediately if they are accidentally exposed.
- Never expose backend API keys in frontend code.

## 4. Environment Variables

Sensitive configuration should be stored in environment variables.

Example:

```env
GROQ_API_KEY=your_api_key_here
```

Never use real credentials in documentation, source code, screenshots, or public repositories.

## 5. File Upload Security

DataMind-AI supports CSV and Excel dataset uploads.

Security considerations:

- Restrict uploads to supported file formats.
- Validate uploaded file extensions and contents.
- Apply reasonable file-size limits.
- Handle malformed or corrupted files safely.
- Avoid executing uploaded file contents as code.
- Do not trust filenames or MIME types alone.
- Avoid exposing internal server errors to users.

## 6. Dataset Privacy

- Treat uploaded datasets as potentially sensitive.
- Do not expose uploaded data to unauthorized users.
- Avoid logging complete datasets or confidential records.
- Do not upload personal or confidential information to public repositories.
- Inform users when their data is processed by external AI services.

## 7. API Security

- Validate incoming API requests.
- Handle exceptions without exposing internal implementation details.
- Configure CORS for trusted frontend origins.
- Apply authentication and authorization before exposing private user datasets.
- Consider rate limiting to reduce API abuse.

## 8. Dependency Security

- Keep Python and Node.js dependencies updated.
- Review third-party packages before installation.
- Remove unused dependencies.
- Monitor known vulnerabilities in project dependencies.

## 9. Git and Repository Security

Never commit:

- `.env` files
- API keys and access tokens
- `.venv/`
- `node_modules/`
- Private datasets
- Passwords or database credentials

Review changes before pushing them to the public repository.

## 10. Disclaimer

DataMind-AI is an evolving project. Although reasonable security practices are followed during development, the application should not be considered production-secure until appropriate security testing, authentication, authorization, and data-protection controls have been implemented.

---

**Maintained by:** DataMind-AI Development Team