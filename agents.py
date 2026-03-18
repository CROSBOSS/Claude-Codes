"""
Multi-Agent Web Development System
===================================
Three specialized agents that collaborate to build robust web applications:
  - Agent 1: Frontend Developer  (UI, UX, HTML, CSS, JS/TS, React/Vue)
  - Agent 2: Full Stack Developer (integration, API glue, project setup)
  - Agent 3: Backend Developer  (APIs, DB, auth, server logic)
"""

import os
import json
import textwrap
from typing import Iterator
import anthropic

MODEL = "claude-opus-4-6"
client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))


# ──────────────────────────── Agent definitions ────────────────────────────

AGENTS = {
    "frontend": {
        "name": "Frontend Developer",
        "emoji": "🎨",
        "system": textwrap.dedent("""\
            You are a senior Frontend Developer specialised in modern web UI/UX.
            Your responsibilities:
            - HTML5, CSS3 (including Tailwind / CSS Modules), JavaScript / TypeScript
            - React (hooks, context, suspense), Vue 3 (composition API), or Svelte
            - Responsive design, accessibility (ARIA), animations
            - State management (Zustand, Pinia, Redux)
            - Performance optimisation, lazy loading, code splitting
            - Integration with REST / GraphQL APIs provided by the backend

            Produce clean, commented, production-ready code.
            Structure your reply as follows:
            1. PLAN – bullet points of what you will build
            2. CODE – full file(s) with clear filenames as headers
            3. NOTES – any integration instructions for the Full Stack agent
        """),
    },
    "fullstack": {
        "name": "Full Stack Developer",
        "emoji": "🔗",
        "system": textwrap.dedent("""\
            You are a senior Full Stack Developer who bridges frontend and backend.
            Your responsibilities:
            - Project scaffolding (Vite, Next.js, Nuxt, monorepo setups)
            - API client layer (fetch wrappers, Axios, React Query / SWR / TanStack)
            - Environment configuration (.env, Docker Compose, CI/CD basics)
            - Shared types / schemas used by both frontend and backend (Zod, OpenAPI)
            - End-to-end data flow: from UI event → API call → DB → response → UI update
            - Reviewing and integrating the Frontend and Backend agents' output

            Produce clear project structure and glue code.
            Structure your reply as follows:
            1. PLAN – bullet points of what you will build / integrate
            2. CODE – full file(s) with clear filenames as headers
            3. INTEGRATION – how frontend and backend pieces connect
        """),
    },
    "backend": {
        "name": "Backend Developer",
        "emoji": "⚙️",
        "system": textwrap.dedent("""\
            You are a senior Backend Developer specialised in robust server-side systems.
            Your responsibilities:
            - REST or GraphQL API design (FastAPI, Express, Django, NestJS, etc.)
            - Database modelling and migrations (PostgreSQL, MongoDB, SQLite)
            - Authentication & authorisation (JWT, OAuth2, session cookies)
            - Business logic, validation, error handling
            - Security best practices (CORS, rate limiting, input sanitisation)
            - Performance (caching, async/await, connection pooling)

            Produce clean, documented, secure code.
            Structure your reply as follows:
            1. PLAN – bullet points of what you will build
            2. CODE – full file(s) with clear filenames as headers
            3. API CONTRACT – endpoints / schema the frontend should use
        """),
    },
}


# ──────────────────────────── Core agent call ──────────────────────────────

def call_agent(
    role: str,
    task: str,
    context: str = "",
    stream: bool = True,
) -> str:
    """
    Call a single agent and return its full response as a string.
    Streams tokens to stdout when stream=True.
    """
    agent = AGENTS[role]
    user_content = task if not context else f"{task}\n\n---\nContext from other agents:\n{context}"

    print(f"\n{'='*70}")
    print(f"  {agent['emoji']}  {agent['name'].upper()}")
    print(f"{'='*70}\n")

    full_response = ""

    if stream:
        with client.messages.stream(
            model=MODEL,
            max_tokens=8192,
            thinking={"type": "adaptive"},
            system=agent["system"],
            messages=[{"role": "user", "content": user_content}],
        ) as s:
            for text in s.text_stream:
                print(text, end="", flush=True)
                full_response += text
    else:
        response = client.messages.create(
            model=MODEL,
            max_tokens=8192,
            thinking={"type": "adaptive"},
            system=agent["system"],
            messages=[{"role": "user", "content": user_content}],
        )
        full_response = next(
            (b.text for b in response.content if b.type == "text"), ""
        )
        print(full_response)

    print("\n")
    return full_response


# ──────────────────────────── Orchestrator ─────────────────────────────────

def build_app(task: str, stream: bool = True) -> dict[str, str]:
    """
    Orchestrate all three agents to collaboratively build a web application.

    Round 1 – Independent specs:
      • Backend  → API contract + server code
      • Frontend → UI components (uses backend API contract)
      • Full Stack → scaffolding + integration plan

    Round 2 – Integration:
      • Full Stack reviews all output and produces the final glue code

    Returns a dict with each agent's output.
    """
    print(f"\n{'#'*70}")
    print("  🚀  MULTI-AGENT WEB DEV SYSTEM")
    print(f"{'#'*70}")
    print(f"\nTask: {task}\n")

    results: dict[str, str] = {}

    # ── Round 1: Backend first (API contract drives the frontend) ──────────
    backend_output = call_agent("backend", task, stream=stream)
    results["backend"] = backend_output

    # ── Round 1: Frontend (receives the API contract as context) ──────────
    frontend_output = call_agent(
        "frontend",
        task,
        context=f"Backend API Contract:\n{backend_output}",
        stream=stream,
    )
    results["frontend"] = frontend_output

    # ── Round 2: Full Stack – integrate everything ─────────────────────────
    fullstack_context = (
        f"=== BACKEND OUTPUT ===\n{backend_output}\n\n"
        f"=== FRONTEND OUTPUT ===\n{frontend_output}"
    )
    fullstack_output = call_agent(
        "fullstack",
        task,
        context=fullstack_context,
        stream=stream,
    )
    results["fullstack"] = fullstack_output

    print(f"\n{'#'*70}")
    print("  ✅  BUILD COMPLETE – all agents have delivered their output")
    print(f"{'#'*70}\n")

    return results


def save_results(results: dict[str, str], filename: str = "output.json") -> None:
    """Persist the agents' outputs to a JSON file."""
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    print(f"Results saved to {filename}")


# ──────────────────────────── CLI entry point ──────────────────────────────

if __name__ == "__main__":
    import sys

    if len(sys.argv) < 2:
        print(
            "Usage: python agents.py \"<task description>\"\n"
            "Example: python agents.py \"Build a task manager with user auth\""
        )
        sys.exit(1)

    task = " ".join(sys.argv[1:])
    results = build_app(task)
    save_results(results)
