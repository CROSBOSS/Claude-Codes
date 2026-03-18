# Multi-Agent Web Development System

A collaborative AI system where **three specialized Claude agents** work together to build robust web applications from a single task description.

## Agents

| Agent | Role | Specialties |
|-------|------|-------------|
| **Backend Developer** | Server & data layer | FastAPI / Express / Django, PostgreSQL, JWT auth, REST/GraphQL |
| **Frontend Developer** | UI & UX | React / Vue / Svelte, TypeScript, Tailwind CSS, state management |
| **Full Stack Developer** | Integration & scaffolding | Project setup, API client layer, shared types, Docker, CI/CD |

## How it works

```
Task description
     │
     ▼
┌─────────────┐
│   Backend   │ ──► API contract + server code
└─────────────┘
     │ (API contract passed as context)
     ▼
┌─────────────┐
│  Frontend   │ ──► UI components that consume the API
└─────────────┘
     │ (both outputs passed as context)
     ▼
┌─────────────┐
│  Full Stack │ ──► Project scaffold + integration glue
└─────────────┘
     │
     ▼
Complete application output (saved to JSON)
```

Each agent uses **Claude Opus 4.6 with adaptive thinking** for maximum quality.

## Quick start

```bash
# 1. Install dependencies
pip install anthropic

# 2. Set your API key
export ANTHROPIC_API_KEY=your-key-here

# 3. Run with a custom task
python agents.py "Build a blog platform with markdown support and comment system"

# 4. Or run the built-in demo (To-Do app with auth + WebSockets)
python demo.py
```

Output is streamed to the terminal in real time and saved to `output.json`.

## Programmatic usage

```python
from agents import build_app, save_results

results = build_app(
    "Build a real-time chat app with rooms and file uploads",
    stream=True,   # stream tokens to stdout
)

# results = {
#   "backend":   "...",   # API, DB models, auth
#   "frontend":  "...",   # React components, hooks
#   "fullstack": "...",   # scaffold, docker-compose, API client
# }

save_results(results, "chat_app.json")
```

## Requirements

- Python 3.9+
- `anthropic` >= 0.86.0
- `ANTHROPIC_API_KEY` environment variable
