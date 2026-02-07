# CLAUDE.md

## Project Overview

A Streamlit-based chatbot application that uses OpenAI's GPT-3.5-turbo model for conversational AI. This is a single-file Python application designed as a starter template for Streamlit Cloud deployment.

## Tech Stack

- **Language:** Python 3.11
- **Web Framework:** Streamlit
- **AI Provider:** OpenAI API (GPT-3.5-turbo)
- **License:** Apache 2.0

## Project Structure

```
├── streamlit_app.py          # Main (and only) application file
├── requirements.txt          # Python dependencies (streamlit, openai)
├── .devcontainer/            # VS Code devcontainer config
│   └── devcontainer.json
├── .github/
│   └── CODEOWNERS
├── README.md
└── LICENSE
```

All application logic lives in `streamlit_app.py` (56 lines). There are no modules, packages, or subdirectories for source code.

## Commands

### Install dependencies
```
pip install -r requirements.txt
```

### Run the app
```
streamlit run streamlit_app.py
```

### Run in devcontainer (CORS/XSRF disabled for local dev)
```
streamlit run streamlit_app.py --server.enableCORS false --server.enableXsrfProtection false
```

### No test, lint, or build commands exist
This project has no testing framework, linter, or build system configured.

## Architecture & Key Patterns

- **Single-file app:** All logic is in `streamlit_app.py` — no separate modules or classes
- **Procedural style:** No OOP; top-to-bottom execution flow
- **Streamlit reactive model:** The script reruns on every user interaction
- **Session state:** Chat history is stored in `st.session_state.messages` as a list of `{"role": str, "content": str}` dicts
- **Streaming:** Uses `st.write_stream()` to display LLM responses in real time
- **API key handling:** Entered by the user at runtime via `st.text_input()` (not stored in code or env vars). Can alternatively be placed in `.streamlit/secrets.toml`

## Dependencies

Only two direct dependencies (no version pins):
- `streamlit` — UI framework
- `openai` — OpenAI API client

## Development Environment

- **Devcontainer:** Python 3.11 (Debian Bullseye) with VS Code extensions (ms-python.python, ms-python.vscode-pylance)
- **Default port:** 8501 (Streamlit default)
- **Deployment target:** Streamlit Community Cloud

## Conventions

- Keep the app as a single file unless complexity demands splitting
- Use Streamlit's built-in chat components (`st.chat_message`, `st.chat_input`)
- Store conversation state in `st.session_state`
- Never hardcode API keys; use runtime input or `.streamlit/secrets.toml`
- The `.gitignore` already excludes `.streamlit/secrets.toml`, `__pycache__/`, virtual environments, and build artifacts
